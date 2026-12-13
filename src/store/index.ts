import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { cartReducer } from '../features/cart/store/cartSlice';
import { catalogReducer } from '../features/catalog/store/catalogSlice';
import { profileReducer } from '../features/profile/store/profileSlice';

const rootReducer = combineReducers({
  catalog: catalogReducer,
  cart: cartReducer,
  profile: profileReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

export function createAppStore(preloadedState?: Partial<RootState>) {
  return configureStore({
    reducer: rootReducer,
    preloadedState,
  });
}

export const store = createAppStore();

export type AppStore = ReturnType<typeof createAppStore>;
export type AppDispatch = AppStore['dispatch'];
