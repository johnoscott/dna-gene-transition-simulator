// Genetic code mapping - all 64 codons with amino acids and binary representations
// Using 6-bit binary (2 bits per nucleotide in codon)
// A=00, U=01, G=10, C=11

const nucleotideToBinary = {
  'A': '00',
  'U': '01', 
  'G': '10',
  'C': '11'
};

// Standard genetic code table with all 64 codons
export const geneticCode = {
  // Phenylalanine
  'UUU': { amino: 'Phe', name: 'Phenylalanine', binary: '010101' },
  'UUC': { amino: 'Phe', name: 'Phenylalanine', binary: '010111' },
  
  // Leucine
  'UUA': { amino: 'Leu', name: 'Leucine', binary: '010100' },
  'UUG': { amino: 'Leu', name: 'Leucine', binary: '010110' },
  'CUU': { amino: 'Leu', name: 'Leucine', binary: '110101' },
  'CUC': { amino: 'Leu', name: 'Leucine', binary: '110111' },
  'CUA': { amino: 'Leu', name: 'Leucine', binary: '110100' },
  'CUG': { amino: 'Leu', name: 'Leucine', binary: '110110' },
  
  // Isoleucine
  'AUU': { amino: 'Ile', name: 'Isoleucine', binary: '000101' },
  'AUC': { amino: 'Ile', name: 'Isoleucine', binary: '000111' },
  'AUA': { amino: 'Ile', name: 'Isoleucine', binary: '000100' },
  
  // Methionine (START)
  'AUG': { amino: 'Met', name: 'Methionine', binary: '000110', special: 'START' },
  
  // Valine
  'GUU': { amino: 'Val', name: 'Valine', binary: '100101' },
  'GUC': { amino: 'Val', name: 'Valine', binary: '100111' },
  'GUA': { amino: 'Val', name: 'Valine', binary: '100100' },
  'GUG': { amino: 'Val', name: 'Valine', binary: '100110' },
  
  // Serine
  'UCU': { amino: 'Ser', name: 'Serine', binary: '011101' },
  'UCC': { amino: 'Ser', name: 'Serine', binary: '011111' },
  'UCA': { amino: 'Ser', name: 'Serine', binary: '011100' },
  'UCG': { amino: 'Ser', name: 'Serine', binary: '011110' },
  'AGU': { amino: 'Ser', name: 'Serine', binary: '001001' },
  'AGC': { amino: 'Ser', name: 'Serine', binary: '001011' },
  
  // Proline
  'CCU': { amino: 'Pro', name: 'Proline', binary: '111101' },
  'CCC': { amino: 'Pro', name: 'Proline', binary: '111111' },
  'CCA': { amino: 'Pro', name: 'Proline', binary: '111100' },
  'CCG': { amino: 'Pro', name: 'Proline', binary: '111110' },
  
  // Threonine
  'ACU': { amino: 'Thr', name: 'Threonine', binary: '001101' },
  'ACC': { amino: 'Thr', name: 'Threonine', binary: '001111' },
  'ACA': { amino: 'Thr', name: 'Threonine', binary: '001100' },
  'ACG': { amino: 'Thr', name: 'Threonine', binary: '001110' },
  
  // Alanine
  'GCU': { amino: 'Ala', name: 'Alanine', binary: '101101' },
  'GCC': { amino: 'Ala', name: 'Alanine', binary: '101111' },
  'GCA': { amino: 'Ala', name: 'Alanine', binary: '101100' },
  'GCG': { amino: 'Ala', name: 'Alanine', binary: '101110' },
  
  // Tyrosine
  'UAU': { amino: 'Tyr', name: 'Tyrosine', binary: '010001' },
  'UAC': { amino: 'Tyr', name: 'Tyrosine', binary: '010011' },
  
  // STOP codons
  'UAA': { amino: 'STOP', name: 'Stop (Ochre)', binary: '010000', special: 'STOP' },
  'UAG': { amino: 'STOP', name: 'Stop (Amber)', binary: '010010', special: 'STOP' },
  'UGA': { amino: 'STOP', name: 'Stop (Opal)', binary: '011000', special: 'STOP' },
  
  // Histidine
  'CAU': { amino: 'His', name: 'Histidine', binary: '110001' },
  'CAC': { amino: 'His', name: 'Histidine', binary: '110011' },
  
  // Glutamine
  'CAA': { amino: 'Gln', name: 'Glutamine', binary: '110000' },
  'CAG': { amino: 'Gln', name: 'Glutamine', binary: '110010' },
  
  // Asparagine
  'AAU': { amino: 'Asn', name: 'Asparagine', binary: '000001' },
  'AAC': { amino: 'Asn', name: 'Asparagine', binary: '000011' },
  
  // Lysine
  'AAA': { amino: 'Lys', name: 'Lysine', binary: '000000' },
  'AAG': { amino: 'Lys', name: 'Lysine', binary: '000010' },
  
  // Aspartic acid
  'GAU': { amino: 'Asp', name: 'Aspartic acid', binary: '100001' },
  'GAC': { amino: 'Asp', name: 'Aspartic acid', binary: '100011' },
  
  // Glutamic acid
  'GAA': { amino: 'Glu', name: 'Glutamic acid', binary: '100000' },
  'GAG': { amino: 'Glu', name: 'Glutamic acid', binary: '100010' },
  
  // Cysteine
  'UGU': { amino: 'Cys', name: 'Cysteine', binary: '011001' },
  'UGC': { amino: 'Cys', name: 'Cysteine', binary: '011011' },
  
  // Tryptophan
  'UGG': { amino: 'Trp', name: 'Tryptophan', binary: '011010' },
  
  // Arginine
  'CGU': { amino: 'Arg', name: 'Arginine', binary: '111001' },
  'CGC': { amino: 'Arg', name: 'Arginine', binary: '111011' },
  'CGA': { amino: 'Arg', name: 'Arginine', binary: '111000' },
  'CGG': { amino: 'Arg', name: 'Arginine', binary: '111010' },
  'AGA': { amino: 'Arg', name: 'Arginine', binary: '001000' },
  'AGG': { amino: 'Arg', name: 'Arginine', binary: '001010' },
  
  // Glycine
  'GGU': { amino: 'Gly', name: 'Glycine', binary: '101001' },
  'GGC': { amino: 'Gly', name: 'Glycine', binary: '101011' },
  'GGA': { amino: 'Gly', name: 'Glycine', binary: '101000' },
  'GGG': { amino: 'Gly', name: 'Glycine', binary: '101010' }
};

// Convert DNA to RNA (T -> U)
export function dnaToRna(dnaSequence) {
  return dnaSequence.replace(/T/g, 'U');
}

// Get codons from RNA sequence
export function getCodons(rnaSequence) {
  const codons = [];
  for (let i = 0; i < rnaSequence.length; i += 3) {
    if (i + 2 < rnaSequence.length) {
      codons.push(rnaSequence.substring(i, i + 3));
    }
  }
  return codons;
}

// Real gene sequences (Open Reading Frames)
export const geneExamples = {
  'insulin': {
    dna: 'ATGTTCGTCAACCAACACCTGTGCGGCTCACACCTGGTGGAAGCTCTCTACCTAGTGTGCGGGGAACGAGGCTTCTTCTACACACCCAAGACCCGCCGGGAGGCAGAGGACCTGCAGGGTGAGCCAACTGCCCATTGCTGCCCCTGGCCGCCCCCAGCCACCCCCTGCTCCTGGCGCTCCCACCCAGCATGGGCAGAAGGGGGCAGGAGGCTGCCACCCAGCAGGGGGTCAGGTGCACTTTTTTAAAAAGAAGTTCTCTTGGTCACGTCCTAA',
    name: 'Human Insulin (partial)',
    description: 'Partial sequence of human insulin gene encoding the preproinsulin peptide'
  },
  'gfp': {
    dna: 'ATGGTGAGCAAGGGCGAGGAGCTGTTCACCGGGGTGGTGCCCATCCTGGTCGAGCTGGACGGCGACGTAAACGGCCACAAGTTCAGCGTGTCCGGCGAGGGCGAGGGCGATGCCACCTACGGCAAGCTGACCCTGAAGTTCATCTGCACCACCGGCAAGCTGCCCGTGCCCTGGCCCACCCTCGTGACCACCCTGACCTACGGCGTGCAGTGCTTCAGCCGCTACCCCGACCACATGAAGCAGCACGACTTCTTCAAGTCCGCCATGCCCGAAGGCTACGTCCAGGAGCGCACCATCTTCTTCAAGGACGACGGCAACTACAAGACCCGCGCCGAGGTGAAGTTCGAGGGCGACACCCTGGTGAACCGCATCGAGCTGAAGGGCATCGACTTCAAGGAGGACGGCAACATCCTGGGGCACAAGCTGGAGTACAACTACAACAGCCACAACGTCTATATCATGGCCGACAAGCAGAAGAACGGCATCAAGGTGAACTTCAAGATCCGCCACAACATCGAGGACGGCAGCGTGCAGCTCGCCGACCACTACCAGCAGAACACCCCCATCGGCGACGGCCCCGTGCTGCTGCCCGACAACCACTACCTGAGCACCCAGTCCGCCCTGAGCAAAGACCCCAACGAGAAGCGCGATCACATGGTCCTGCTGGAGTTCGTGACCGCCGCCGGGATCACTCTCGGCATGGACGAGCTGTACAAGTAA',
    name: 'Green Fluorescent Protein (GFP)',
    description: 'Complete coding sequence for enhanced GFP from jellyfish'
  },
  'hemoglobin': {
    dna: 'ATGGTGCATCTGACTCCTGAGGAGAAGTCTGCCGTTACTGCCCTGTGGGGCAAGGTGAACGTGGATGAAGTTGGTGGTGAGGCCCTGGGCAGGCTGCTGGTGGTCTACCCTTGGACCCAGAGGTTCTTTGAGTCCTTTGGGGATCTGTCCACTCCTGATGCTGTTATGGGCAACCCTAAGGTGAAGGCTCATGGCAAGAAAGTGCTCGGTGCCTTTAGTGATGGCCTGGCTCACCTGGACAACCTCAAGGGCACCTTTGCCACACTGAGTGAGCTGCACTGTGACAAGCTGCACGTGGATCCTGAGAACTTCAGGCTCCTGGGCAACGTGCTGGTCTGTGTGCTGGCCCATCACTTTGGCAAAGAATTCACCCCACCAGTGCAGGCTGCCTATCAGAAAGTGGTGGCTGGTGTGGCTAATGCCCTGGCCCACAAGTATCACTAA',
    name: 'Human β-Hemoglobin',
    description: 'Human beta-globin gene that encodes the β-subunit of hemoglobin'
  },
  'lactase': {
    dna: 'ATGGAGCTGTCTTGGCATGTAGTCTTTATTGCCCTGCTAAGTTTTTCATGTTGGTCAATAAGGATGCCTTCAGAGGGTTGATTGATGATCCAACAACTTCTGCTACTTCTCAGTAA',
    name: 'Lactase (partial)',
    description: 'Partial sequence of human lactase gene involved in lactose digestion'
  },
  'p53': {
    dna: 'ATGGAGGAGCCGCAGTCAGATCCTAGCGTCGAGCCCCCTCTGAGTCAGGAAACATTTTCAGACCTATGGAAACTACTTCCTGAAAACAACGTTCTGTCCCCCTTGCCGTCCCAAGCAATGGATGATTTGATGCTGTCCCCGGACGATATTGAACAATGGTTCACTGAAGACCCAGGTCCAGATGAAGCTCCCAGAATGCCAGAGGCTGCTCCCCCCGTGGCCCCTGCACCAGCAGCTCCTACACCGGCGGCCCCTGCACCAGCCCCCTCCTGGCCCCTGTCATCTTCTGTCCCTTCCCAGAAAACCTACCAGGGCAGCTACGGTTTCCGTCTGGGCTTCTTGCATTCTGGGACAGCCAAGTCTGTGACTTGCACGTACTCCCCTGCCCTCAACAAGATGTTTTGCCAACTGGCCAAGACCTGCCCTGTGCAGCTGTGGGTTGATTCCACACCCCCGCCCGGCACCCGCGTCCGCGCCATGGCCATCTACAAGCAGTCACAGCACATGACGGAGGTTGTGAGGCGCTGCCCCCACCATGAGCGCTGCTCAGATAGCGATGGTCTGGCCCCTCCTCAGCATCTTATCCGAGTGGAAGGAAATTTGCGTGTGGAGTATTTGGATGACAGAAACACTTTTCGACATAGTGTGGTGGTGCCCTATGAGCCGCCTGAGGTTGGCTCTGACTGTACCACCATCCACTACAACTACATGTGTAACAGTTCCTGCATGGGCGGCATGAACCGGAGGCCCATCCTCACCATCATCACACTGGAAGACTCCAGTGGTAATCTACTGGGACGGAACAGCTTTGAGGTGCGTGTTTGTGCCTGTCCTGGGAGAGACCGGCGCACAGAGGAAGAGAATCTCCGCAAGAAAGGGGAGCCTCACCACGAGCTGCCCCCAGGGAGCACTAAGCGAGCACTGCCCAACAACACCAGCTCCTCTCCCCAGCCAAAGAAGAAACCACTGGATGGAGAATATTTCACCCTTCAGATCCGTGGGCGTGAGCGCTTCGAGATGTTCCGAGAGCTGAATGAGGCCTTGGAACTCAAGGATGCCCAGGCTGGGAAGGAGCCAGGGGGGAGCAGGGCTCACTCCAGCCACCTGAAGTCCAAAAAGGGTCAGTCTACCTCCCGCCATAAAAAACTCATGTTCAAGACAGAAGGGCCTGACTCAGACTAA',
    name: 'p53 Tumor Suppressor',
    description: 'Human p53 tumor suppressor gene - guardian of the genome'
  },
  'simple': {
    dna: 'ATGTTCCTGGTGGCGGGATAA',
    name: 'Simple Example',
    description: 'A short synthetic sequence: Met-Phe-Leu-Val-Ala-Gly-STOP'
  }
};

// Default gene
export const sampleGene = geneExamples.simple;