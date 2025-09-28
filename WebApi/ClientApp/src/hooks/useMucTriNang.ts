import { useEffect, useMemo } from "react";
import { rootActions } from "../state/actions/rootActions";
import { eReducerStatusBase } from "../state/reducer-model/eReducerStatusBase";
import { useAppDispatch } from "./useAppDispatch";
import { useAppSelector } from "./useAppSelector";

export const useMucTriNang = () => {
  const { status, mucTriNangs } = useAppSelector((x) => x.category.mucTriNang);
  const dispatch = useAppDispatch();
  useEffect(() => {
    if (
      status === eReducerStatusBase.is_not_initialization ||
      status === eReducerStatusBase.is_need_reload
    ) {
      dispatch(rootActions.category.mucTriNang.LOAD_START(undefined));
    }
  }, [status]);
  const source = useMemo(() => {
    return mucTriNangs.filter((g) => g.status);
  }, [mucTriNangs]);

  const mucTriNangDictionary = useMemo(() => {
    let obj: any = {};
    source.forEach((mucTriNang) => {
      obj[mucTriNang.id.toString()] = mucTriNang;
    });
    return obj;
  }, [source]);
  return {
    mucTriNangs: source,
    mucTriNangDictionary,
    isLoading: status === eReducerStatusBase.is_loading,
  };
};
