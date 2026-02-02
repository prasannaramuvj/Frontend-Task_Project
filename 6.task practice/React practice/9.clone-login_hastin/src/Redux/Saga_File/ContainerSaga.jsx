


import { call, put, takeLatest, all } from "redux-saga/effects";
import * as actions from "../Action_File/ContainerAction";
import * as types from "../Type_File/ContainerType";
import containerApi from "../../API/axiosInstance";


const ACTIVE_URL = "api/container/search/ACTIVE";
const ADD_URL = "https://hastin-container.com/staging/api/container/create";
const UPDATE_URL = "https://hastin-container.com/staging/api/container/update";
const DEPOT_URL = "https://hastin-container.com/staging/api/depot/all";

function* fetchContainer() {
  try {
    const requestData = {pagination: { index: 1, rowCount: -1 } };
    const response = yield call( containerApi.put, "https://hastin-container.com/staging/api/container/search/ACTIVE", requestData);

    console.log("🔥 API RESPONSE FULL DATA:", response.data);

    const apiData =
      response.data?.data?.tableData ||
      response.data?.data ||
      response.data ||
      [];

    yield put(actions.fetchContainerSuccess({ data: { tableData: apiData } }));
  } catch (err) {
    console.error("❌ Fetch container error:", err);
    yield put(actions.fetchContainerFailure(err.response?.data || err.message));
  }
}


function* addContainer(action) {
  try {
    yield call(containerApi.post, ADD_URL, action.payload);
    yield put({ type: types.FETCH_CONTAINER_REQUEST }); // Refresh data after adding
  } catch (err) {
    console.error("❌ Add container error:", err);
    yield put(actions.addContainerFailure(err.response?.data || err.message));
  }
}


function* updateContainer(action) {
  try {
    yield call(containerApi.put, `${UPDATE_URL}/${action.payload.id}`, action.payload);
    yield put({ type: types.FETCH_CONTAINER_REQUEST });
  } catch (err) {
    yield put(actions.updateContainerFailure(err.response?.data || err.message));
  }
}

export default function* containerSaga() {
  yield takeLatest(types.FETCH_CONTAINER_REQUEST, fetchContainer);
  yield takeLatest(types.ADD_CONTAINER_REQUEST, addContainer);
  yield takeLatest(types.UPDATE_CONTAINER_REQUEST, updateContainer);
}