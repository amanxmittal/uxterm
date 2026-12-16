import React from 'react';
import FittsLawDemo from './FittsLawDemo';
import HicksLawDemo from './HicksLawDemo';
import GestaltDemo from './GestaltDemo';
import ContrastDemo from './ContrastDemo';
import ChunkingLab from './ChunkingLab';
import ProgressiveDisclosureLab from './ProgressiveDisclosureLab';
import TypographyScaleLab from './TypographyScaleLab';

export default function LabMount({ termId }) {
  switch (termId) {
    case 'fitts-law':
      return <FittsLawDemo />;
    case 'hicks-law':
      return <HicksLawDemo />;
    case 'gestalt-laws-of-grouping':
      return <GestaltDemo />;
    case 'web-accessibility':
    case 'inclusive-design':
    case 'color-theory':
      return <ContrastDemo />;
    case 'chunking':
    case 'millers-law':
      return <ChunkingLab />;
    case 'progressive-disclosure':
      return <ProgressiveDisclosureLab />;
    case 'leading':
      return <TypographyScaleLab />;
    default:
      return null;
  }
}
