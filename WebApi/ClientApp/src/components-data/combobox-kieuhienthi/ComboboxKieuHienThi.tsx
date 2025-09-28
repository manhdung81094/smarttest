import { ChevronDownIcon } from "@primer/octicons-react";
import { ActionList, ActionMenu } from "@primer/react";
import { useMemo } from "react";
import { IComboboxBaseProps } from "../../model/ui/IComboboxBaseProps";

interface IComboboxKieuHienThiProps extends IComboboxBaseProps {}

const ComboboxKieuHienThi = (props: IComboboxKieuHienThiProps) => {
  const dataSource = useMemo(() => {
    return [
      { id: 1, text: `${props.preText ?? ""}Toàn bộ đề` },
      { id: 2, text: `${props.preText ?? ""}Hiển thị từng phần` },
      { id: 3, text: `${props.preText ?? ""}Hiển thị từng câu` },
      { id: 4, text: `${props.preText ?? ""}Thời gian cho phần` },
      { id: 5, text: `${props.preText ?? ""}Thời gian cho từng câu` },
      {
        id: 6,
        text: `${props.preText ?? ""}Thời gian cho cả đề - mỗi câu có tối đa`,
      },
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
        {selectedData
          ? selectedData.text
          : props.placeHolder ?? "Chọn kiểu hiển thị"}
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

export default ComboboxKieuHienThi;
