import './style.css';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import { GridHelper } from 'three';
import { geneticCode, geneExamples, dnaToRna, getCodons } from './geneticCode';

// Scene setup
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0a0a);

// Camera setup
const camera = new THREE.PerspectiveCamera(
  75, 
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.set(0, 5, 40);

// Renderer setup
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
document.getElementById('app').appendChild(renderer.domElement);

// Controls
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);

const pointLight = new THREE.PointLight(0xffffff, 1);
pointLight.position.set(10, 10, 10);
scene.add(pointLight);

const pointLight2 = new THREE.PointLight(0xffffff, 0.5);
pointLight2.position.set(-10, -10, 10);
scene.add(pointLight2);

// Groups for organization
const dnaGroup = new THREE.Group();
const rnaGroup = new THREE.Group();
const polymeraseGroup = new THREE.Group();
const tRNAGroup = new THREE.Group();
const aminoAcidChainGroup = new THREE.Group();
const sceneGroup = new THREE.Group(); // Container for all animated content

sceneGroup.add(dnaGroup);
sceneGroup.add(rnaGroup);
sceneGroup.add(polymeraseGroup);
sceneGroup.add(tRNAGroup);
sceneGroup.add(aminoAcidChainGroup);
scene.add(sceneGroup);

// Add grid
const gridHelper = new GridHelper(50, 50, 0x444444, 0x222222);
gridHelper.position.y = -20;
scene.add(gridHelper);

// Nucleotide colors
const nucleotideColors = {
  'A': 0x00ff00,  // Green - Adenine
  'T': 0xff0000,  // Red - Thymine
  'G': 0xffff00,  // Yellow - Guanine
  'C': 0x0000ff,  // Blue - Cytosine
  'U': 0xff00ff   // Magenta - Uracil (RNA)
};

// Amino acid colors (simplified)
const aminoAcidColors = {
  'Phe': 0xFF6B6B,
  'Leu': 0x4ECDC4,
  'Ile': 0x45B7D1,
  'Met': 0x96CEB4,
  'Val': 0xFECE51,
  'Ser': 0xDDA0DD,
  'Pro': 0xFF7F50,
  'Thr': 0x98D8C8,
  'Ala': 0xF7DC6F,
  'Tyr': 0xF8B195,
  'His': 0xC06C84,
  'Gln': 0x355C7D,
  'Asn': 0x725A7A,
  'Lys': 0x5CDB95,
  'Asp': 0xEE6C4D,
  'Glu': 0x3D5A80,
  'Cys': 0xE63946,
  'Trp': 0x457B9D,
  'Arg': 0x1D3557,
  'Gly': 0xA8DADC,
  'STOP': 0x333333
};

// Store DNA structure for unwinding
let dnaStrands = {
  strand1: [],
  strand2: [],
  basePairs: [],
  originalPositions: {
    strand1: [],
    strand2: []
  }
};

// Create DNA double helix with unwinding capability
function createDNAHelix(sequence) {
  const helixGroup = new THREE.Group();
  const complement = getComplementStrand(sequence);
  
  // Clear previous DNA
  dnaStrands.strand1 = [];
  dnaStrands.strand2 = [];
  dnaStrands.basePairs = [];
  dnaStrands.originalPositions.strand1 = [];
  dnaStrands.originalPositions.strand2 = [];
  
  const radius = 3;
  const height = sequence.length * 0.8;
  const turns = sequence.length / 10;
  
  // Create backbone curves
  const backbone1Points = [];
  const backbone2Points = [];
  
  for (let i = 0; i < sequence.length; i++) {
    const angle = (i / sequence.length) * Math.PI * 2 * turns;
    const y = (i / sequence.length) * height - height / 2;
    
    // First strand
    const x1 = Math.cos(angle) * radius;
    const z1 = Math.sin(angle) * radius;
    backbone1Points.push(new THREE.Vector3(x1, y, z1));
    
    // Second strand (180 degrees offset)
    const x2 = Math.cos(angle + Math.PI) * radius;
    const z2 = Math.sin(angle + Math.PI) * radius;
    backbone2Points.push(new THREE.Vector3(x2, y, z2));
  }
  
  // Create backbone geometries
  const backboneMaterial = new THREE.LineBasicMaterial({ color: 0x808080, linewidth: 2 });
  
  const backbone1Geometry = new THREE.BufferGeometry().setFromPoints(backbone1Points);
  const backbone1 = new THREE.Line(backbone1Geometry, backboneMaterial);
  helixGroup.add(backbone1);
  
  const backbone2Geometry = new THREE.BufferGeometry().setFromPoints(backbone2Points);
  const backbone2 = new THREE.Line(backbone2Geometry, backboneMaterial);
  helixGroup.add(backbone2);
  
  // Create base pairs
  for (let i = 0; i < sequence.length; i++) {
    const angle = (i / sequence.length) * Math.PI * 2 * turns;
    const y = (i / sequence.length) * height - height / 2;
    
    // Nucleotide positions
    const x1 = Math.cos(angle) * radius;
    const z1 = Math.sin(angle) * radius;
    const x2 = Math.cos(angle + Math.PI) * radius;
    const z2 = Math.sin(angle + Math.PI) * radius;
    
    // Create nucleotide spheres
    const nucleotide1Geometry = new THREE.SphereGeometry(0.4, 16, 16);
    const nucleotide1Material = new THREE.MeshPhongMaterial({ 
      color: nucleotideColors[sequence[i]],
      emissive: nucleotideColors[sequence[i]],
      emissiveIntensity: 0.2
    });
    const nucleotide1 = new THREE.Mesh(nucleotide1Geometry, nucleotide1Material);
    nucleotide1.position.set(x1, y, z1);
    nucleotide1.userData = { base: sequence[i], position: i, strand: 1 };
    helixGroup.add(nucleotide1);
    dnaStrands.strand1.push(nucleotide1);
    dnaStrands.originalPositions.strand1.push(new THREE.Vector3(x1, y, z1));
    
    const nucleotide2Geometry = new THREE.SphereGeometry(0.4, 16, 16);
    const nucleotide2Material = new THREE.MeshPhongMaterial({ 
      color: nucleotideColors[complement[i]],
      emissive: nucleotideColors[complement[i]],
      emissiveIntensity: 0.2
    });
    const nucleotide2 = new THREE.Mesh(nucleotide2Geometry, nucleotide2Material);
    nucleotide2.position.set(x2, y, z2);
    nucleotide2.userData = { base: complement[i], position: i, strand: 2 };
    helixGroup.add(nucleotide2);
    dnaStrands.strand2.push(nucleotide2);
    dnaStrands.originalPositions.strand2.push(new THREE.Vector3(x2, y, z2));
    
    // Create base pair connection
    const connectionGeometry = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(x1, y, z1),
      new THREE.Vector3(x2, y, z2)
    ]);
    const connectionMaterial = new THREE.LineBasicMaterial({ 
      color: 0x404040, 
      opacity: 0.3,
      transparent: true 
    });
    const connection = new THREE.Line(connectionGeometry, connectionMaterial);
    connection.userData = { position: i };
    helixGroup.add(connection);
    dnaStrands.basePairs.push(connection);
  }
  
  return helixGroup;
}

// Unwind DNA at specific position
function unwindDNA(position, amount) {
  const unwindRange = 3; // Number of base pairs to unwind on each side
  
  for (let i = Math.max(0, position - unwindRange); i <= Math.min(dnaStrands.strand1.length - 1, position + unwindRange); i++) {
    const distance = Math.abs(i - position);
    const factor = Math.max(0, 1 - distance / unwindRange) * amount;
    
    if (dnaStrands.strand1[i] && dnaStrands.strand2[i]) {
      // Move strands apart
      const offset = factor * 2;
      dnaStrands.strand1[i].position.x = dnaStrands.originalPositions.strand1[i].x - offset;
      dnaStrands.strand2[i].position.x = dnaStrands.originalPositions.strand2[i].x + offset;
      
      // Hide base pair connections when unwound
      if (dnaStrands.basePairs[i]) {
        dnaStrands.basePairs[i].visible = factor < 0.3;
      }
    }
  }
}

// Create RNA Polymerase
function createRNAPolymerase() {
  const polymerase = new THREE.Group();
  
  // Main body (elongated sphere)
  const bodyGeometry = new THREE.SphereGeometry(2, 32, 16);
  bodyGeometry.scale(1.5, 1, 1);
  const bodyMaterial = new THREE.MeshPhongMaterial({
    color: 0x9B59B6,
    emissive: 0x9B59B6,
    emissiveIntensity: 0.1,
    transparent: true,
    opacity: 0.8
  });
  const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
  polymerase.add(body);
  
  // Active site (glowing core)
  const coreGeometry = new THREE.SphereGeometry(0.5, 16, 16);
  const coreMaterial = new THREE.MeshPhongMaterial({
    color: 0xFFFF00,
    emissive: 0xFFFF00,
    emissiveIntensity: 0.5
  });
  const core = new THREE.Mesh(coreGeometry, coreMaterial);
  polymerase.add(core);
  
  return polymerase;
}

// Create tRNA molecule
function createTRNA(anticodon, aminoAcid) {
  const tRNA = new THREE.Group();
  
  // Cloverleaf structure (simplified as L-shape)
  const stemCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0, 1, 0),
    new THREE.Vector3(0.5, 1.5, 0),
    new THREE.Vector3(1, 1.5, 0)
  ]);
  
  const tubeGeometry = new THREE.TubeGeometry(stemCurve, 20, 0.1, 8, false);
  const tubeMaterial = new THREE.MeshPhongMaterial({ 
    color: 0x00CED1,
    emissive: 0x00CED1,
    emissiveIntensity: 0.1
  });
  const stem = new THREE.Mesh(tubeGeometry, tubeMaterial);
  tRNA.add(stem);
  
  // Anticodon loop (bottom)
  const anticodonGroup = new THREE.Group();
  for (let i = 0; i < 3; i++) {
    const nucleotideGeometry = new THREE.SphereGeometry(0.15, 8, 8);
    const nucleotideMaterial = new THREE.MeshPhongMaterial({
      color: nucleotideColors[anticodon[i]],
      emissive: nucleotideColors[anticodon[i]],
      emissiveIntensity: 0.3
    });
    const nucleotide = new THREE.Mesh(nucleotideGeometry, nucleotideMaterial);
    nucleotide.position.set(i * 0.3 - 0.3, 0, 0);
    anticodonGroup.add(nucleotide);
  }
  anticodonGroup.position.set(0, -0.2, 0);
  tRNA.add(anticodonGroup);
  
  // Amino acid (top)
  const aminoAcidGeometry = new THREE.SphereGeometry(0.3, 16, 16);
  const aminoAcidMaterial = new THREE.MeshPhongMaterial({
    color: aminoAcidColors[aminoAcid] || 0xFFFFFF,
    emissive: aminoAcidColors[aminoAcid] || 0xFFFFFF,
    emissiveIntensity: 0.2
  });
  const aminoAcidMesh = new THREE.Mesh(aminoAcidGeometry, aminoAcidMaterial);
  aminoAcidMesh.position.set(1, 1.8, 0);
  tRNA.add(aminoAcidMesh);
  
  tRNA.userData = { anticodon, aminoAcid };
  return tRNA;
}

// Create amino acid chain
function createAminoAcidChain(aminoAcids) {
  const chain = new THREE.Group();
  
  for (let i = 0; i < aminoAcids.length; i++) {
    const aminoAcid = aminoAcids[i];
    
    // Create amino acid sphere
    const aaGeometry = new THREE.SphereGeometry(0.5, 16, 16);
    const aaMaterial = new THREE.MeshPhongMaterial({
      color: aminoAcidColors[aminoAcid] || 0xFFFFFF,
      emissive: aminoAcidColors[aminoAcid] || 0xFFFFFF,
      emissiveIntensity: 0.2
    });
    const aaMesh = new THREE.Mesh(aaGeometry, aaMaterial);
    aaMesh.position.set(i * 1.2, 0, 0);
    chain.add(aaMesh);
    
    // Create peptide bond (connection between amino acids)
    if (i > 0) {
      const bondGeometry = new THREE.CylinderGeometry(0.1, 0.1, 1.2);
      const bondMaterial = new THREE.MeshPhongMaterial({ color: 0x808080 });
      const bond = new THREE.Mesh(bondGeometry, bondMaterial);
      bond.rotation.z = Math.PI / 2;
      bond.position.set((i - 0.5) * 1.2, 0, 0);
      chain.add(bond);
    }
  }
  
  return chain;
}

// Get complement DNA strand
function getComplementStrand(sequence) {
  const complement = {
    'A': 'T',
    'T': 'A',
    'G': 'C',
    'C': 'G'
  };
  return sequence.split('').map(base => complement[base]).join('');
}

// Get anticodon from codon
function getAnticodon(codon) {
  const complement = {
    'A': 'U',
    'U': 'A',
    'G': 'C',
    'C': 'G'
  };
  return codon.split('').map(base => complement[base]).join('');
}

// Animation variables
let transcriptionProgress = 0;
let translationProgress = 0;
let isTranscribing = false;
let isTranslating = false;
let isPaused = false;
let rnaSequence = '';
let aminoAcidSequence = [];
let currentDNA = null;
let currentRNA = null;
let currentPolymerase = null;
let currentAminoAcidChain = null;
let activeTRNAs = [];
let currentGene = geneExamples.simple;
let animationSpeed = 1.0;
let isLooping = true;
let isSpinning = false;
let showGrid = true;

// Initialize DNA
function initializeDNA(gene = currentGene) {
  // Clear all groups
  dnaGroup.clear();
  rnaGroup.clear();
  polymeraseGroup.clear();
  tRNAGroup.clear();
  aminoAcidChainGroup.clear();
  
  currentGene = gene;
  currentDNA = createDNAHelix(currentGene.dna);
  dnaGroup.add(currentDNA);
  
  // Reset variables
  rnaSequence = '';
  aminoAcidSequence = [];
  transcriptionProgress = 0;
  translationProgress = 0;
  isTranscribing = false;
  isTranslating = false;
  activeTRNAs = [];
}

// Start transcription animation
function startTranscription() {
  if (isTranscribing && !isPaused) return;
  
  if (!isTranscribing) {
    isTranscribing = true;
    transcriptionProgress = 0;
    rnaSequence = '';
    aminoAcidSequence = [];
    translationProgress = 0;
    
    // Clear previous RNA and translation products
    rnaGroup.clear();
    tRNAGroup.clear();
    aminoAcidChainGroup.clear();
    activeTRNAs = [];
    
    // Add RNA polymerase
    currentPolymerase = createRNAPolymerase();
    currentPolymerase.position.y = -8;
    polymeraseGroup.add(currentPolymerase);
  }
  
  isPaused = false;
  updateControlButtons();
}

// Pause/Resume transcription
function pauseTranscription() {
  if (!isTranscribing) return;
  isPaused = !isPaused;
  updateControlButtons();
}

// Step through transcription one base at a time
function stepTranscription() {
  if (!isTranscribing) {
    startTranscription();
    isPaused = true;
  }
  
  if (isTranscribing) {
    // Advance by one base
    transcriptionProgress += 30;
    updateTranscriptionStep();
    updateControlButtons();
  }
}

// Update speed from slider
function updateSpeed(value) {
  animationSpeed = parseFloat(value);
  // Format display based on speed value
  if (animationSpeed >= 10) {
    document.getElementById('speed-value').textContent = `${Math.round(animationSpeed)}x`;
  } else {
    document.getElementById('speed-value').textContent = `${animationSpeed.toFixed(1)}x`;
  }
}

// Update control button states
function updateControlButtons() {
  const startBtn = document.getElementById('transcribe-btn');
  const pauseBtn = document.getElementById('pause-btn');
  const stepBtn = document.getElementById('step-btn');
  
  if (isTranscribing && !isPaused) {
    startBtn.disabled = true;
    pauseBtn.textContent = 'Pause';
    pauseBtn.disabled = false;
    stepBtn.disabled = true;
  } else if (isTranscribing && isPaused) {
    startBtn.disabled = true;
    pauseBtn.textContent = 'Resume';
    pauseBtn.disabled = false;
    stepBtn.disabled = false;
  } else {
    startBtn.disabled = false;
    pauseBtn.textContent = 'Pause';
    pauseBtn.disabled = true;
    stepBtn.disabled = false;
  }
}

// Toggle loop
function toggleLoop() {
  isLooping = !isLooping;
  const loopBtn = document.getElementById('loop-toggle');
  loopBtn.classList.toggle('active', isLooping);
  loopBtn.textContent = isLooping ? 'Loop: ON' : 'Loop: OFF';
}

// Toggle scene spinning
function toggleSpin() {
  isSpinning = !isSpinning;
  const spinBtn = document.getElementById('spin-toggle');
  spinBtn.classList.toggle('active', isSpinning);
  spinBtn.textContent = isSpinning ? 'Spin: ON' : 'Spin: OFF';
}

// Toggle grid
function toggleGrid() {
  showGrid = !showGrid;
  gridHelper.visible = showGrid;
  const gridBtn = document.getElementById('grid-toggle');
  gridBtn.classList.toggle('active', showGrid);
  gridBtn.textContent = showGrid ? 'Grid: ON' : 'Grid: OFF';
}

// Update transcription and translation
function updateTranscription() {
  if (!isTranscribing || isPaused) return;
  
  transcriptionProgress += 0.3 * animationSpeed;
  updateTranscriptionStep();
}

// Separate function for transcription step logic
function updateTranscriptionStep() {
  const baseIndex = Math.floor(transcriptionProgress / 30);
  
  if (baseIndex < currentGene.dna.length) {
    // Move polymerase along DNA
    const y = (baseIndex / currentGene.dna.length) * 16 - 8;
    if (currentPolymerase) {
      currentPolymerase.position.y = y;
    }
    
    // Unwind DNA at polymerase position
    unwindDNA(baseIndex, 1.0);
    
    // Add next base to RNA
    if (rnaSequence.length <= baseIndex) {
      const rnaBase = currentGene.dna[baseIndex] === 'T' ? 'U' : currentGene.dna[baseIndex];
      rnaSequence += rnaBase;
      
      // Create RNA nucleotide
      const rnaGeometry = new THREE.SphereGeometry(0.3, 16, 16);
      const rnaMaterial = new THREE.MeshPhongMaterial({
        color: nucleotideColors[rnaBase],
        emissive: nucleotideColors[rnaBase],
        emissiveIntensity: 0.3
      });
      const rnaNucleotide = new THREE.Mesh(rnaGeometry, rnaMaterial);
      rnaNucleotide.position.set(6, y, 0);
      rnaGroup.add(rnaNucleotide);
      
      // Start translation when we have a complete codon
      if (rnaSequence.length >= 3 && rnaSequence.length % 3 === 0) {
        const codonIndex = Math.floor((rnaSequence.length - 1) / 3);
        const codon = rnaSequence.substring(codonIndex * 3, codonIndex * 3 + 3);
        translateCodon(codon, codonIndex);
      }
      
      // Update display
      updateCodonDisplay();
    }
  } else {
    // Transcription complete
    isTranscribing = false;
    
    // Remove polymerase
    if (currentPolymerase) {
      polymeraseGroup.remove(currentPolymerase);
    }
    
    // Rewind DNA
    for (let i = 0; i < dnaStrands.strand1.length; i++) {
      if (dnaStrands.strand1[i]) {
        dnaStrands.strand1[i].position.copy(dnaStrands.originalPositions.strand1[i]);
      }
      if (dnaStrands.strand2[i]) {
        dnaStrands.strand2[i].position.copy(dnaStrands.originalPositions.strand2[i]);
      }
      if (dnaStrands.basePairs[i]) {
        dnaStrands.basePairs[i].visible = true;
      }
    }
    
    // Loop if enabled
    if (isLooping) {
      setTimeout(() => {
        initializeDNA();
        startTranscription();
      }, 1000);
    } else {
      updateControlButtons();
    }
  }
}

// Translate codon with tRNA
function translateCodon(codon, index) {
  const codonData = geneticCode[codon];
  if (!codonData) return;
  
  // Skip if stop codon
  if (codonData.special === 'STOP') {
    isTranslating = false;
    return;
  }
  
  // Create tRNA with anticodon
  const anticodon = getAnticodon(codon);
  const tRNA = createTRNA(anticodon, codonData.amino);
  
  // Position tRNA
  tRNA.position.set(8 + index * 2, -12, 0);
  tRNAGroup.add(tRNA);
  activeTRNAs.push(tRNA);
  
  // Add amino acid to chain
  aminoAcidSequence.push(codonData.amino);
  
  // Update amino acid chain
  if (currentAminoAcidChain) {
    aminoAcidChainGroup.remove(currentAminoAcidChain);
  }
  currentAminoAcidChain = createAminoAcidChain(aminoAcidSequence);
  currentAminoAcidChain.position.set(-aminoAcidSequence.length * 0.6, -16, 0);
  aminoAcidChainGroup.add(currentAminoAcidChain);
}

// Update codon display
function updateCodonDisplay() {
  const codons = getCodons(rnaSequence);
  const codonInfo = document.getElementById('codon-info');
  
  let html = '<h3>Translation Process:</h3>';
  html += '<div class="translation-info">';
  html += `<p>RNA: ${rnaSequence}</p>`;
  html += `<p>Codons: ${codons.length}</p>`;
  html += `<p>Amino Acids: ${aminoAcidSequence.length}</p>`;
  html += '</div>';
  
  html += '<h3>Codon → Amino Acid:</h3><div class="codon-list">';
  
  codons.forEach((codon, index) => {
    const codonData = geneticCode[codon];
    if (codonData) {
      const specialClass = codonData.special ? `special-${codonData.special.toLowerCase()}` : '';
      const translated = index < aminoAcidSequence.length ? 'translated' : '';
      html += `
        <div class="codon-item ${specialClass} ${translated}">
          <div class="codon">${codon}</div>
          <div class="binary">${codonData.binary}</div>
          <div class="amino">${codonData.amino}</div>
          <div class="name">${codonData.name}</div>
        </div>
      `;
    }
  });
  
  html += '</div>';
  codonInfo.innerHTML = html;
}

// Load gene from selection or custom input
function loadGene(geneKey) {
  if (geneKey === 'custom') {
    const customDNA = document.getElementById('custom-dna').value.toUpperCase().replace(/[^ATGC]/g, '');
    if (customDNA.length < 3) {
      alert('Please enter a valid DNA sequence (at least 3 bases, ATGC only)');
      return;
    }
    if (customDNA.length % 3 !== 0) {
      alert('Warning: DNA sequence length should be a multiple of 3 for complete codons');
    }
    currentGene = {
      dna: customDNA,
      name: 'Custom Sequence',
      description: `User-provided sequence (${customDNA.length} bp)`
    };
  } else {
    currentGene = geneExamples[geneKey];
  }
  initializeDNA(currentGene);
  updateGeneInfo();
}

// Update gene info display
function updateGeneInfo() {
  document.getElementById('gene-name').textContent = `Gene: ${currentGene.name}`;
  document.getElementById('gene-desc').textContent = currentGene.description;
  document.getElementById('gene-seq').textContent = `DNA: ${currentGene.dna.length > 60 ? currentGene.dna.substring(0, 60) + '...' : currentGene.dna}`;
  document.getElementById('gene-length').textContent = `Length: ${currentGene.dna.length} bp (${Math.floor(currentGene.dna.length / 3)} codons)`;
}

// Validate DNA input
function validateDNAInput(input) {
  const cleaned = input.toUpperCase().replace(/[^ATGC]/g, '');
  document.getElementById('custom-dna').value = cleaned;
  const charCount = cleaned.length;
  document.getElementById('dna-count').textContent = `${charCount} bp`;
  
  if (charCount > 0 && charCount % 3 !== 0) {
    document.getElementById('dna-count').style.color = '#f87171';
  } else {
    document.getElementById('dna-count').style.color = '#4ade80';
  }
}

// Create UI
function createUI() {
  const uiContainer = document.createElement('div');
  uiContainer.id = 'ui-container';
  uiContainer.innerHTML = `
    <div class="panel">
      <h2>DNA → RNA → Protein</h2>
      
      <div class="gene-selector">
        <label for="gene-select">Select Gene:</label>
        <select id="gene-select">
          <option value="simple">Simple Example</option>
          <option value="insulin">Human Insulin</option>
          <option value="hemoglobin">Human β-Hemoglobin</option>
          <option value="gfp">Green Fluorescent Protein</option>
          <option value="lactase">Lactase</option>
          <option value="p53">p53 Tumor Suppressor</option>
          <option value="custom">Custom Sequence</option>
        </select>
      </div>
      
      <div id="custom-input" style="display: none;">
        <label for="custom-dna">Enter DNA Sequence (ATGC only):</label>
        <textarea id="custom-dna" placeholder="e.g., ATGGCGTAA" rows="3"></textarea>
        <div class="dna-info">
          <span id="dna-count">0 bp</span>
          <button id="load-custom">Load Sequence</button>
        </div>
      </div>
      
      <div class="gene-info">
        <h3 id="gene-name">Gene: ${currentGene.name}</h3>
        <p id="gene-desc">${currentGene.description}</p>
        <p id="gene-seq">DNA: ${currentGene.dna}</p>
        <p id="gene-length">Length: ${currentGene.dna.length} bp (${Math.floor(currentGene.dna.length / 3)} codons)</p>
      </div>
      
      <div class="controls">
        <button id="transcribe-btn">Start</button>
        <button id="pause-btn" disabled>Pause</button>
        <button id="step-btn">Step</button>
        <button id="reset-btn">Reset</button>
      </div>
      
      <div class="speed-control">
        <label for="speed-slider">Animation Speed:</label>
        <div class="speed-wrapper">
          <input type="range" id="speed-slider" min="0.1" max="100" step="0.1" value="1.0">
          <span id="speed-value">1.0x</span>
        </div>
      </div>
      
      <div class="toggle-controls">
        <button id="loop-toggle" class="toggle-btn active">Loop: ON</button>
        <button id="spin-toggle" class="toggle-btn">Spin: OFF</button>
        <button id="grid-toggle" class="toggle-btn active">Grid: ON</button>
      </div>
      
      <div id="codon-info"></div>
      
      <div class="legend">
        <h3>Process Overview:</h3>
        <div class="process-step">1. DNA unwinds at transcription site</div>
        <div class="process-step">2. RNA Polymerase synthesizes mRNA</div>
        <div class="process-step">3. tRNAs bring amino acids</div>
        <div class="process-step">4. Amino acid chain forms (protein)</div>
      </div>
    </div>
  `;
  document.body.appendChild(uiContainer);
  
  // Add event listeners
  document.getElementById('transcribe-btn').addEventListener('click', startTranscription);
  document.getElementById('pause-btn').addEventListener('click', pauseTranscription);
  document.getElementById('step-btn').addEventListener('click', stepTranscription);
  document.getElementById('reset-btn').addEventListener('click', () => {
    isTranscribing = false;
    isPaused = false;
    initializeDNA();
    updateControlButtons();
  });
  
  // Speed control
  document.getElementById('speed-slider').addEventListener('input', (e) => {
    updateSpeed(e.target.value);
  });
  
  // Toggle controls
  document.getElementById('loop-toggle').addEventListener('click', toggleLoop);
  document.getElementById('spin-toggle').addEventListener('click', toggleSpin);
  document.getElementById('grid-toggle').addEventListener('click', toggleGrid);
  
  // Gene selector
  document.getElementById('gene-select').addEventListener('change', (e) => {
    const value = e.target.value;
    if (value === 'custom') {
      document.getElementById('custom-input').style.display = 'block';
    } else {
      document.getElementById('custom-input').style.display = 'none';
      loadGene(value);
    }
  });
  
  // Custom DNA input
  document.getElementById('custom-dna').addEventListener('input', (e) => {
    validateDNAInput(e.target.value);
  });
  
  document.getElementById('load-custom').addEventListener('click', () => {
    loadGene('custom');
  });
}

// Animation loop
function animate() {
  requestAnimationFrame(animate);
  
  controls.update();
  
  // Rotate DNA helix slowly
  if (dnaGroup && !isTranscribing) {
    dnaGroup.rotation.y += 0.001;
  }
  
  // Spin entire scene if enabled
  if (isSpinning) {
    sceneGroup.rotation.y += 0.003;
  }
  
  // Update transcription
  updateTranscription();
  
  // Animate tRNAs
  activeTRNAs.forEach((tRNA, index) => {
    tRNA.position.y = -12 + Math.sin(Date.now() * 0.001 + index) * 0.5;
    tRNA.rotation.z = Math.sin(Date.now() * 0.002 + index) * 0.1;
  });
  
  // Animate amino acid chain
  if (currentAminoAcidChain) {
    currentAminoAcidChain.position.y = -16 + Math.sin(Date.now() * 0.001) * 0.2;
  }
  
  renderer.render(scene, camera);
}

// Handle window resize
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// Initialize
initializeDNA();
createUI();
updateControlButtons();
animate();