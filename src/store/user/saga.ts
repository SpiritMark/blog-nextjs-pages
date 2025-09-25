import { call, put, takeEvery } from 'redux-saga/effects';
import { PayloadAction } from '@reduxjs/toolkit';
import { 
  fetchUserProfile,
  fetchUserProfileSuccess,
  fetchUserProfileFailure,
  updateUserProfile,
  updateUserProfileSuccess,
  updateUserProfileFailure,
  UserProfile
} from './index';
import { userApi } from '@/api/user';

function* fetchUserProfileSaga() {
  try {
    const profile: UserProfile = yield call(userApi.getProfile);
    yield put(fetchUserProfileSuccess(profile));
  } catch (error) {
    yield put(fetchUserProfileFailure(error instanceof Error ? error.message : '获取用户信息失败'));
  }
}

function* updateUserProfileSaga(action: PayloadAction<Partial<UserProfile>>) {
  try {
    const updatedProfile: UserProfile = yield call(userApi.updateProfile, action.payload);
    yield put(updateUserProfileSuccess(updatedProfile));
  } catch (error) {
    yield put(updateUserProfileFailure(error instanceof Error ? error.message : '更新用户信息失败'));
  }
}

export function* userSaga() {
  yield takeEvery(fetchUserProfile.type, fetchUserProfileSaga);
  yield takeEvery(updateUserProfile.type, updateUserProfileSaga);
}
