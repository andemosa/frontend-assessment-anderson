import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';

import ProductCardSkeleton from './../components/ui/ProductCardSkeleton';

describe('ProductCardSkeleton', () => {
  it('renders without crashing', () => {
    const { container } = render(<ProductCardSkeleton />);
    expect(container).toBeInTheDocument();
  });

  it('has the correct number of skeleton elements', () => {
    const { container } = render(<ProductCardSkeleton />);

    // Check for the image skeleton
    const imageSkeletons = container.querySelectorAll('.aspect-square');
    expect(imageSkeletons.length).toBeGreaterThan(0);

    // Check for text skeletons (multiple divs representing title/price lines)
    const textSkeletons = container.querySelectorAll('.rounded.bg-gray-200');
    expect(textSkeletons.length).toBeGreaterThan(0);
  });

  it('applies the animate-pulse class', () => {
    const { container } = render(<ProductCardSkeleton />);
    const skeletonCard = container.firstChild;
    expect(skeletonCard).toHaveClass('animate-pulse');
  });
});
