import { ChevronDownIcon } from "@primer/octicons-react";
import { ActionList, ActionMenu } from "@primer/react";
import { useMemo } from "react";
import { IComboboxBaseProps } from "../../model/ui/IComboboxBaseProps";

interface IComboboxHocKyProps extends IComboboxBaseProps {}

const ComboboxHocKy = (props: IComboboxHocKyProps) => {
  const dataSource = useMemo(() => {
    // return keHoachNams.map(x => ({ id: x.nam_hoc, text: `${props.preText ?? ""}${x.nam_hoc}` }))
    return [
      { id: 1, text: `${props.preText ?? ""}Học kỳ 1` },
      { id: 2, text: `${props.preText ?? ""}Học kỳ 2` },
    ];
  }, [props.preText]);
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
        {selectedData ? selectedData.text : props.placeHolder ?? "Chọn học kỳ"}
      </ActionMenu.Button>
      <ActionMenu.Overlay width="auto">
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

export default ComboboxHocKy;
