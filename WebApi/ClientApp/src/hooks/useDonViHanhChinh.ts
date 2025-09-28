import { useEffect, useMemo } from "react";
import { rootActions } from "../state/actions/rootActions";
import { eReducerStatusBase } from "../state/reducer-model/eReducerStatusBase";
import { useAppDispatch } from "./useAppDispatch";
import { useAppSelector } from "./useAppSelector";

export const useDonViHanhChinh = () => {
  const { status, donViHanhChinhs } = useAppSelector(
    (x) => x.category.donViHanhChinh
  );
  const dispatch = useAppDispatch();
  useEffect(() => {
    if (
      status === eReducerStatusBase.is_not_initialization ||
      status === eReducerStatusBase.is_need_reload
    ) {
      dispatch(rootActions.category.donViHanhChinh.LOAD_START(undefined));
    }
  }, [status]);
  const donViHanhChinhDictionary = useMemo(() => {
    let obj: any = {};
    donViHanhChinhs.forEach((donViHanhChinh) => {
      obj[donViHanhChinh.id_dv.toString()] = donViHanhChinh;
    });
    return obj;
  }, [donViHanhChinhs]);
  return {
    donViHanhChinhs,
    donViHanhChinhDictionary,
    isLoading: status === eReducerStatusBase.is_loading,
  };
};
