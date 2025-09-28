import { ChevronDownIcon } from "@primer/octicons-react";
import { ActionList, ActionMenu } from "@primer/react";
import { useMemo } from "react";
import { IComboboxBaseProps } from "../../model/ui/IComboboxBaseProps";
import { eMucDoNhanThucDic } from "../../model/common/eTypeAnswer";

interface IComboboxMucDoNhanThucProps extends IComboboxBaseProps {}

const ComboboxMucDoNhanThuc = (props: IComboboxMucDoNhanThucProps) => {
  const dataSource = useMemo(() => {
    return Object.entries(eMucDoNhanThucDic).map(([key, text]) => ({
      id: parseInt(key),
      text: `${props.preText ?? ""}${text}`,
    }));
  }, [props.preText]);

  const selectedData = useMemo(() => {
    if (props.value !== undefined) {
      return dataSource.find((x) => x.id === props.value);
    }
    return undefined;
  }, [dataSource, props.value]);

  return (
    <ActionMenu>
      <ActionMenu.Button
        size="small"
        aria-label=""
        trailingAction={props.trailingAction ?? ChevronDownIcon}
        variant={props.variant}
        sx={props.sx}
      >
        {selectedData
          ? selectedData.text
          : props.placeHolder ?? "Chọn dạng câu trả lời"}
      </ActionMenu.Button>
      <ActionMenu.Overlay width="auto">
        <ActionList selectionVariant="single">
          {dataSource.map((item) => (
            <ActionList.Item
              key={item.id}
              selected={props.value !== undefined && item.id === props.value}
              onSelect={() => {
                props.onValueChanged(item.id, item);
              }}
            >
              {item.text}
            </ActionList.Item>
          ))}
        </ActionList>
      </ActionMenu.Overlay>
    </ActionMenu>
  );
};

export default ComboboxMucDoNhanThuc;
