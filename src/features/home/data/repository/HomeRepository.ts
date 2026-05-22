import {
  getProductsByCategoryApi,
  getProductsCategoryApi,
} from '../api/homeApi';

class HomeRepository {
  async getProductCategories() {
    return getProductsCategoryApi();
  }

  async getProductsByCategory(category: string) {
    return getProductsByCategoryApi(category);
  }
}

export default new HomeRepository();
