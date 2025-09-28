import { call, put, takeLatest } from "redux-saga/effects";
import { cauHoiApi } from "../../../api/cau-hoi/cauHoiApi";
import { IBaseRespone } from "../../../model/respone/IBaseRespone";
import {
  eCauHoiActionIds,
  ICauHoiActionTypes,
} from "../../action-types/cau-hoi/ICauHoiActions";
import { rootActions } from "../../actions/rootActions";
import { ICauHoiSelectRequest } from "../../../model/request/cau-hoi/ICauHoiSelectRequest";
import { IProcessRequest } from "../../../model/request/IProcessRequest";

export function* cauHoiSaga(): any {
  yield takeLatest(eCauHoiActionIds.LOAD_START, loadWorker);
  yield takeLatest(eCauHoiActionIds.DELETE_START, deleteWorker);
  yield takeLatest(eCauHoiActionIds.SAVE_START, saveWorker);
  yield takeLatest(eCauHoiActionIds.IMPORT_WORD_START, importWordWorker);
  yield takeLatest(
    eCauHoiActionIds.CHECK_DUPLICATE_START,
    checkDuplicateWorker
  );
}

function* loadWorker(action: ICauHoiActionTypes): any {
  const res: IBaseRespone = yield call(
    cauHoiApi.SelectPaging,
    action.payload as ICauHoiSelectRequest
  );
  if (res.is_success) {
    yield put(rootActions.cauHoi.cauHoi.LOAD_SUCCESS(res.data));
  } else {
    yield put(rootActions.cauHoi.cauHoi.LOAD_ERRR(res.message ?? "Có lỗi"));
  }
}

function* saveWorker(action: ICauHoiActionTypes): any {
  let res: IBaseRespone;
  const payload = action.payload as FormData;
  // Parse payload nếu nó là chuỗi

  const submitData = payload.get("json");
  const data = JSON.parse(submitData as string) as any;

  if (data.question.id > 0) {
    res = yield call(cauHoiApi.Update, payload);
  } else {
    res = yield call(cauHoiApi.Insert, payload);
  }
  if (res) {
    if (res.is_success) {
      yield put(rootActions.cauHoi.cauHoi.SAVE_SUCCESS(res.data));
    } else {
      yield put(rootActions.cauHoi.cauHoi.SAVE_ERROR(res.message ?? "Có lỗi"));
    }
  }
}

function* deleteWorker(action: ICauHoiActionTypes): any {
  const res: IBaseRespone = yield call(
    cauHoiApi.Delete,
    action.payload as number
  );
  if (res.is_success) {
    yield put(rootActions.cauHoi.cauHoi.DELETE_SUCCESS(res.data));
  } else {
    yield put(rootActions.cauHoi.cauHoi.DELETE_ERROR(res.message ?? "Có lỗi"));
  }
}

function* importWordWorker(action: ICauHoiActionTypes): any {
  const res: boolean = yield call(
    cauHoiApi.ImportWord,
    action.payload as IProcessRequest<FormData>
  );
  if (res) {
    yield put(rootActions.cauHoi.cauHoi.IMPORT_WORD_SUCCESS(undefined));
  } else {
    yield put(rootActions.cauHoi.cauHoi.IMPORT_WORD_ERROR("Có lỗi"));
  }
}

function* checkDuplicateWorker(action: ICauHoiActionTypes): any {
  const res: IBaseRespone = yield call(
    cauHoiApi.CheckDuplicate,
    action.payload as ICauHoiSelectRequest
  );
  if (res.is_success) {
    yield put(rootActions.cauHoi.cauHoi.CHECK_DUPLICATE_SUCCESS(res.data));
  } else {
    yield put(
      rootActions.cauHoi.cauHoi.CHECK_DUPLICATE_ERROR(res.message ?? "Có lỗi")
    );
  }
}
