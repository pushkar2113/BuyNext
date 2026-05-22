import { createSlice } from '@reduxjs/toolkit';
import { CategoryModel } from '../../data/models/CategoryModel';
import { ProductModel } from '../../data/models/ProductModel';
import { productCategoriesThunk, productsByCategoryThunk } from './homeThunk';

type HomeState = {
  loadingCategory: boolean;
  categoryFetchError: string | null;
  catgoryList: CategoryModel[];

  loadingProducts: boolean;
  productsError: string | null;
  productList: ProductModel[];
};

const initialState: HomeState = {
  loadingCategory: false,
  categoryFetchError: null,
  catgoryList: [],

  loadingProducts: false,
  productsError: null,
  productList: [],
};

export const homeSlice = createSlice({
  name: 'home',
  initialState,
  reducers: {},
  extraReducers: builder => {
    // category list
    builder.addCase(productCategoriesThunk.pending, state => {
      state.loadingCategory = true;
    });

    builder.addCase(productCategoriesThunk.fulfilled, (state, action) => {
      state.loadingCategory = false;
      state.catgoryList = action.payload;
    });

    builder.addCase(productCategoriesThunk.rejected, (state, action) => {
      state.loadingCategory = false;
      state.categoryFetchError =
        action.error.message || 'Failed to fetch product categories';
    });

    // products by category
    builder.addCase(productsByCategoryThunk.pending, state => {
      state.loadingProducts = true;
    });

    builder.addCase(productsByCategoryThunk.fulfilled, (state, action) => {
      state.loadingProducts = false;
      state.productList = action.payload;
    });

    builder.addCase(productsByCategoryThunk.rejected, (state, action) => {
      state.loadingProducts = false;
      state.productsError =
        action.error.message || 'Failed to fetch products for category';
    });
  },
});
