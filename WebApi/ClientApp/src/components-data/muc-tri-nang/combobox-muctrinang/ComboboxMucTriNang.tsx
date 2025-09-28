import { TriangleDownIcon, XCircleFillIcon } from "@primer/octicons-react";
import { Box, Button, SelectPanel } from "@primer/react";
import { useMemo, useState } from "react";
import { IComboboxBaseProps } from "../../../model/ui/IComboboxBaseProps";
import { IMucTriNang } from "../../../model/respone/category/IMucTriNang";
import Text from "../../../components-ui/text";
import { useMucTriNang } from "../../../hooks/useMucTriNang";

interface IComboboxMucTriNangProps extends IComboboxBaseProps {
  ids?: number[];
}
const getTrailingVisual = (MucTriNang: IMucTriNang) => {
  return (
    <Text
      text={MucTriNang.code}
      sx={{
        color: "fg.muted",
        fontSize: "12px",
      }}
    />
  );
};
const ComboboxMucTriNang = (props: IComboboxMucTriNangProps) => {
  const { mucTriNangs } = useMucTriNang();
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState("");

  const dataSource = useMemo(() => {
    return mucTriNangs
      .filter((g) => !props.ids || props.ids.includes(g.id))
      .map((x) => ({
        id: x.id,
        text: `${props.preText ?? ""}${x.name}`,
        search: `${x.name} ${x.code}`,
        trailingVisual: getTrailingVisual(x),
      }));
  }, [props.preText, mucTriNangs, props]);
  const filterdData = useMemo(() => {
    return dataSource.filter((item) =>
      item.search.toLowerCase().includes(filter.toLowerCase())
    );
  }, [dataSource, filter]);
  const selectedData = useMemo(() => {
    return dataSource.find((item) => item.id === props.value);
  }, [props.value, dataSource]);
  return (
    <SelectPanel
      renderAnchor={({
        children,
        "aria-labelledby": ariaLabelledBy,
        ...anchorProps
      }) => (
        <Button
          variant={props.variant}
          trailingAction={TriangleDownIcon}
          aria-labelledby={` ${ariaLabelledBy}`}
          {...anchorProps}
          block={props.block}
          size="small"
        >
          <p
            style={{
              maxWidth: props.maxWidth,
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {selectedData
              ? selectedData.text
              : props.placeHolder ?? "Chọn mức trí năng"}
          </p>
        </Button>
      )}
      title={
        <>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <Box sx={{ flex: 1 }}>
              {props.placeHolder ?? "Chọn mức trí năng"}
            </Box>
            {(props.isShowClearButton === undefined ||
              props.isShowClearButton === true) &&
              (props.value ?? 0) > 0 && (
                <Button
                  trailingVisual={XCircleFillIcon}
                  variant="invisible"
                  sx={{
                    color: "danger.emphasis",
                    mr: -2,
                  }}
                  onClick={() => {
                    props.onValueChanged(0);
                  }}
                >
                  Bỏ chọn
                </Button>
              )}
          </Box>
        </>
      }
      placeholderText="Nhập từ khóa tìm kiếm"
      open={open}
      onOpenChange={setOpen}
      items={filterdData}
      selected={selectedData}
      onSelectedChange={(data: any) => {
        if (!data) props.onValueChanged(0);
        else props.onValueChanged(data.id);
      }}
      onFilterChange={setFilter}
      showItemDividers={true}
      overlayProps={{ width: "large", height: "medium" }}
    />
  );
};

export default ComboboxMucTriNang;
