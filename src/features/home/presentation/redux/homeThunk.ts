import { createAsyncThunk } from '@reduxjs/toolkit';
import HomeRepository from '../../data/repository/HomeRepository';

export const productCategoriesThunk = createAsyncThunk(
  'home/productCategories',
  async (_, { rejectWithValue }) => {
    try {
      // Call the repository method to fetch product categories
      const response = await HomeRepository.getProductCategories();
      return response; // Return the fetched data
    } catch (error) {
      console.error('Error fetching product categories:', error);
      return rejectWithValue('Failed to fetch product categories');
    }
  },
);

export const productsByCategoryThunk = createAsyncThunk(
  'home/productsByCategory',
  async (category: string, { rejectWithValue }) => {
    try {
      return await HomeRepository.getProductsByCategory(category);
    } catch (error) {
      return rejectWithValue(`Failed to fetch products for category ${error}`);
    }
  },
);
