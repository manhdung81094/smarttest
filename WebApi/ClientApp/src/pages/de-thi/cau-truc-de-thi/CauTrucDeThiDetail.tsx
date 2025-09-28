import { Box, FormControl, PageHeader, Stack } from "@primer/react";
import Page from "../../../components-ui/page";
import TextInput from "../../../components-ui/text-input";
import { useWindowSize } from "../../../hooks/useWindowSize";
import DataTable from "../../../components-ui/data-table";
import Text from "../../../components-ui/text";
import { useAppDispatch } from "../../../hooks/useAppDispatch";
import { rootActions } from "../../../state/actions/rootActions";
import { useAppSelector } from "../../../hooks/useAppSelector";
import { useEffect } from "react";
import { useNumericParams } from "../../../hooks/useNumericParams";

const mainActions = rootActions.deThi.cauTrucDeThi;

const CauTrucDeThiDetail = () => {
  const { height } = useWindowSize();
  const { id } = useNumericParams(["id"]);
  const dispatch = useAppDispatch();
  console.log(id);
  // const { cauTrucDeThiEditing, status, sectionData } = useAppSelector(
  //   (x) => x.deThi.cauTrucDeThi
  // );

  // useEffect(() => {
  //   if (id) {
  //     dispatch(mainActions.LOAD_SECTION_DATA_START(id));
  //     setIsDungTaiLieu(
  //       cauTrucDeThiEditing?.is_dungtailieu === false ? "0" : "1"
  //     );
  //     setIdMon(cauTrucDeThiEditing?.id_mon ?? 0);
  //     setIsTronDeThi(!cauTrucDeThiEditing?.is_trondethi);
  //   }
  // }, [cauTrucDeThiEditing]);

  // console.log("cauTrucDeThiEditing", cauTrucDeThiEditing);

  return (
    <Page title="Xem thông tin cấu trúc đề thi">
      <PageHeader role="banner" aria-label="Title">
        <PageHeader.TitleArea>
          <PageHeader.Title
            sx={{
              fontSize: "20px",
            }}
          >
            Xem thông tin cấu trúc đề thi
          </PageHeader.Title>
        </PageHeader.TitleArea>
      </PageHeader>
      <Box
        sx={{
          width: "100%",
          display: "grid",
        }}
      >
        <Box
          sx={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            marginTop: "20px",
          }}
        >
          <Box sx={{ gap: 2 }}>
            <FormControl>
              <FormControl.Label>Tên</FormControl.Label>
              <TextInput size="small" disabled={true} />
            </FormControl>
          </Box>
          <Box sx={{ gap: 1 }}>
            <FormControl>
              <FormControl.Label>Số đề thi</FormControl.Label>
              <TextInput size="small" disabled={true} />
            </FormControl>
          </Box>
        </Box>
        <Box
          sx={{
            width: "100%",
            display: "grid",
          }}
        >
          <FormControl>
            <FormControl.Label>Ngân hàng câu hỏi</FormControl.Label>
            <TextInput size="small" />
          </FormControl>
        </Box>
        <Box
          sx={{
            width: "100%",
            display: "grid",
          }}
        >
          <FormControl>
            <FormControl.Label>Ghi chú</FormControl.Label>
            <TextInput size="small" />
          </FormControl>
        </Box>
        <Box
          sx={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
          }}
        >
          <FormControl>
            <FormControl.Label>Mẫu đề thi</FormControl.Label>
            <TextInput size="small" />
          </FormControl>
          <FormControl>
            <FormControl.Label>Trộn</FormControl.Label>
            <TextInput size="small" />
          </FormControl>
          <FormControl>
            <FormControl.Label>Kiểu hiển thị</FormControl.Label>
            <TextInput size="small" />
          </FormControl>
        </Box>
        <Box
          sx={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
          }}
        >
          <FormControl>
            <FormControl.Label>Thời gian</FormControl.Label>
            <TextInput size="small" />
          </FormControl>
          <FormControl>
            <FormControl.Label>Số câu hỏi</FormControl.Label>
            <TextInput size="small" />
          </FormControl>
        </Box>
        <Box
          sx={{
            width: "100%",
            display: "grid",
          }}
        >
          <DataTable
            emptyComponent={
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text text="Không có dữ liệu" />
              </Box>
            }
            height={`${height - 80}px`}
            data={[]}
            columns={[
              {
                caption: "Phần",
                dataField: "name",
                align: "center",
              },

              {
                caption: "Loại",
                dataField: "",
                width: "150px",
                align: "center",
              },
              {
                caption: "Số câu hỏi",
                dataField: "",
                align: "center",
              },
              {
                caption: "Tên chủ đề",
                dataField: "",
                align: "center",
              },
              {
                caption: "Điểm",
                dataField: "",
                align: "center",
              },
            ]}
          />
        </Box>
      </Box>
    </Page>
  );
};

export default CauTrucDeThiDetail;
