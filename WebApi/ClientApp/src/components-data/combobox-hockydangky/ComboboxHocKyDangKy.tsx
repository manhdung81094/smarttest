import { ChevronDownIcon } from "@primer/octicons-react";
import { ActionList, ActionMenu } from "@primer/react";
import { useEffect, useMemo } from "react";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import { useAppSelector } from "../../hooks/useAppSelector";
import { IComboboxBaseProps } from "../../model/ui/IComboboxBaseProps";
import { rootActions } from "../../state/actions/rootActions";
import { eReducerStatusBase } from "../../state/reducer-model/eReducerStatusBase";

interface IComboboxHocKyDangKyProps extends IComboboxBaseProps {
  hoc_ky: number;
  nam_hoc: string;
}

const ComboboxHocKyDangKy = (props: IComboboxHocKyDangKyProps) => {
  const { hocKyDangKys, status } = useAppSelector(
    (x) => x.category.hocKyDangKy
  );
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(rootActions.category.hocKyDangKy.LOAD_START(""));
  }, [props.hoc_ky, props.nam_hoc]);

  const dataSource = useMemo(() => {
    return hocKyDangKys
      ?.filter((g) => g.hoc_ky === props.hoc_ky && g.nam_hoc === props.nam_hoc)
      ?.sort((a, b) => a.dot - b.dot)
      ?.map((x) => ({
        id: x.ky_dang_ky,
        text: `${props.preText ?? ""}${x.dot}: ${x.mo_ta_chi_tiet}`,
      }));
  }, [props.preText, hocKyDangKys, props.hoc_ky, props.nam_hoc]);
  const selectedData = useMemo(() => {
    if (props.value) {
      return dataSource.find((x) => x.id === props.value);
    }
    return undefined;
  }, [dataSource, props.value]);
  return (
    <ActionMenu>
      <ActionMenu.Button
        aria-label=""
        trailingAction={props.trailingAction ?? ChevronDownIcon}
        variant={props.variant}
        sx={props.sx}
        size="small"
      >
        {selectedData ? selectedData.text : props.placeHolder ?? "Chọn đợt"}
      </ActionMenu.Button>
      <ActionMenu.Overlay width="small">
        <ActionList selectionVariant="single">
          {dataSource.map((item, index) => {
            return (
              <ActionList.Item
                key={item.text}
                selected={props.value !== undefined && item.id === props.value}
                onSelect={() => {
                  props.onValueChanged(item.id, item);
                }}
              >
                {item.text}
              </ActionList.Item>
            );
          })}
        </ActionList>
      </ActionMenu.Overlay>
    </ActionMenu>
  );
};

export default ComboboxHocKyDangKy;
