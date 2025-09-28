import { all } from "redux-saga/effects";
import { dotTaoDeSaga } from "./dotTaoDeSaga";
import { cauTrucDeThiSaga } from "./cauTrucDeThiSaga";
import { deThiSaga } from "./deThiSaga";

export default function* deThiSagaWrapper() {
  yield all([dotTaoDeSaga(), cauTrucDeThiSaga(), deThiSaga()]);
}
