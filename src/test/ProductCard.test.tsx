import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';

import ProductCard from './../components/products/ProductCard';
import { Product } from '@/types/product';

const mockProduct: Product = {
  id: 1,
  title: 'Test Product',
  description: 'This is a test product description',
  price: 99.99,
  discountPercentage: 10,
  rating: 4.5,
  stock: 50,
  brand: 'TestBrand',
  category: 'Electronics',
  thumbnail: 'https://example.com/test.jpg',
  images: ['https://example.com/test1.jpg', 'https://example.com/test2.jpg'],
};

describe('ProductCard', () => {
  it('renders product title', () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText('Test Product')).toBeInTheDocument();
  });

  it('renders product price formatted correctly', () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText('$99.99')).toBeInTheDocument();
  });

  it('renders category badge', () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText('Electronics')).toBeInTheDocument();
  });

  it('renders rating', () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText(/4.5/)).toBeInTheDocument();
  });

  it('renders brand', () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText('TestBrand')).toBeInTheDocument();
  });

  it('renders discount percentage when available', () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText('-10%')).toBeInTheDocument();
  });

  it('does not render discount when percentage is 0', () => {
    const productNoDiscount = { ...mockProduct, discountPercentage: 0 };
    render(<ProductCard product={productNoDiscount} />);
    expect(screen.queryByText('-0%')).not.toBeInTheDocument();
  });

  it('renders link with correct href', () => {
    render(<ProductCard product={mockProduct} />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/products/1');
  });

  it('has accessible aria-label', () => {
    render(<ProductCard product={mockProduct} />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('aria-label', 'View details for Test Product');
  });

  it('shows out of stock overlay when stock is 0', () => {
    const outOfStockProduct = { ...mockProduct, stock: 0 };
    render(<ProductCard product={outOfStockProduct} />);
    expect(screen.getByText('Out of Stock')).toBeInTheDocument();
  });
});
