import { useEffect, useMemo } from "react";
import { rootActions } from "../state/actions/rootActions";
import { eReducerStatusBase } from "../state/reducer-model/eReducerStatusBase";
import { useAppDispatch } from "./useAppDispatch";
import { useAppSelector } from "./useAppSelector";

export const useChuDe = (id_nhomcauhoi: number) => {
  const { status, chuDes, isShowEditModal } = useAppSelector(
    (x) => x.category.chuDe
  );
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(rootActions.category.chuDe.LOAD_START(id_nhomcauhoi));
  }, [id_nhomcauhoi]);

  const source = useMemo(() => {
    return chuDes
      .filter((g) => g.status)
      .map((g) => {
        return {
          ...g,
          name: "--".repeat(g.level) + " " + g.name,
        };
      });
  }, [chuDes]);

  const chuDeDictionary = useMemo(() => {
    let obj: any = {};
    source.forEach((chuDe) => {
      obj[chuDe.id.toString()] = chuDe;
    });
    return obj;
  }, [source]);
  return {
    chuDes: source,
    chuDeDictionary,
    isLoading: status === eReducerStatusBase.is_loading,
    isShowEditModal,
  };
};
