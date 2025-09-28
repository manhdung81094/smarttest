import { ChevronDownIcon } from "@primer/octicons-react";
import { ActionList, ActionMenu } from "@primer/react";
import { useMemo } from "react";
import { IComboboxBaseProps } from "../../model/ui/IComboboxBaseProps";
import { IKeHoachNam } from "../../model/respone/category/IKeHoachNam";

interface IComboboxNamHocProps
  extends Omit<IComboboxBaseProps, "value" | "onValueChanged"> {
  value?: string;
  onValueChanged: (id: string, data?: any) => void;
}

const ComboboxNamHoc = (props: IComboboxNamHocProps) => {
  const currentYear = new Date().getFullYear();
  const keHoachNams = useMemo(() => {
    const years = [] as IKeHoachNam[];
    for (let y = 2020; y < currentYear + 1; y++) {
      years.push({
        nam_hoc: `${y}-${y + 1}`,
      } as IKeHoachNam);
    }
    return years;
  }, [currentYear]);

  const dataSource = useMemo(() => {
    return keHoachNams.map((x) => ({
      id: x.nam_hoc,
      text: `${props.preText ?? ""}${x.nam_hoc}`,
    }));
  }, [props.preText, keHoachNams]);
  const selectedData = useMemo(() => {
    if (props.value) {
      return dataSource.find((x) => x.text.toString() === props.value);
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
        {selectedData ? selectedData.text : props.placeHolder ?? "Chọn năm học"}
      </ActionMenu.Button>
      <ActionMenu.Overlay width="auto">
        <ActionList selectionVariant="single">
          {dataSource.map((item, index) => {
            return (
              <ActionList.Item
                key={item.text}
                selected={
                  props.value !== undefined &&
                  item.text.toString() === props.value
                }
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

export default ComboboxNamHoc;
