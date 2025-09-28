import { useEffect, useMemo } from "react";
import { rootActions } from "../state/actions/rootActions";
import { eReducerStatusBase } from "../state/reducer-model/eReducerStatusBase";
import { useAppDispatch } from "./useAppDispatch";
import { useAppSelector } from "./useAppSelector";

export const useNhomCauHoi = (id_mon?: number) => {
  const { status, nhomCauHois } = useAppSelector((x) => x.cauHoi.nhomCauHoi);
  const dispatch = useAppDispatch();
  useEffect(() => {
    if (
      status === eReducerStatusBase.is_not_initialization ||
      status === eReducerStatusBase.is_need_reload
    ) {
      dispatch(rootActions.cauHoi.nhomCauHoi.LOAD_START(undefined));
    }
  }, [status]);

  const source = useMemo(() => {
    return nhomCauHois.filter(
      (g) => g.status && (!id_mon || g.id_mon === id_mon)
    );
  }, [nhomCauHois, id_mon]);

  const chuDeDictionary = useMemo(() => {
    let obj: any = {};
    source.forEach((nhomCauHoi) => {
      obj[nhomCauHoi.id.toString()] = nhomCauHoi;
    });
    return obj;
  }, [source]);
  return {
    nhomCauHois: source,
    chuDeDictionary,
    isLoading: status === eReducerStatusBase.is_loading,
  };
};
