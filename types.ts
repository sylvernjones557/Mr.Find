export interface ExtractionResult {
  rawText: string;
  sources: Array<{
    uri: string;
    title: string;
  }>;
}

export interface GroundingChunk {
  web?: {
    uri?: string;
    title?: string;
  };
}

export interface GroundingMetadata {
  groundingChunks?: GroundingChunk[];
}
