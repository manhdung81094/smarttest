import { TriangleDownIcon, XCircleFillIcon } from "@primer/octicons-react";
import { Box, Button, SelectPanel } from "@primer/react";
import { useMemo, useState } from "react";
import { useToChucThi } from "../../../hooks/useToChucThi";
import { IThongTinToChucThiRequest } from "../../../model/request/category/IThongTinToChucThiRequest";
import { IComboboxBaseProps } from "../../../model/ui/IComboboxBaseProps";
import moment from "moment";

interface IComboboxToChucThiProps extends IComboboxBaseProps {
  request: IThongTinToChucThiRequest;
}
const ComboboxToChucThi = (props: IComboboxToChucThiProps) => {
  const { toChucThis } = useToChucThi(props.request);
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState("");

  const dataSource = useMemo(() => {
    return toChucThis.map((x) => ({
      id: x.id_thi,
      text: `${props.preText ?? ""}${x.ten_dot} - ${x.mo_ta}, ngày ${moment(
        x.ngay_thi
      ).format("DD/MM/YYYY")}, tiết ${x.tu_tiet + 1} - ${
        x.tu_tiet + x.so_tiet
      }, lần ${x.lan_thi}`,
      search: `${x.ten_dot} ${x.mo_ta}`,
    }));
  }, [props.preText, toChucThis, props]);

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
              : props.placeHolder ?? "Chọn đợt thi"}
          </p>
        </Button>
      )}
      title={
        <>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <Box sx={{ flex: 1 }}>{props.placeHolder ?? "Chọn đợt thi"}</Box>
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

export default ComboboxToChucThi;
