import { TrashIcon, XIcon, ZapIcon } from "@primer/octicons-react";
import { ActionList, Box } from "@primer/react";
import Button from "../../../components-ui/button";
import Text from "../../../components-ui/text";
import { useAppDispatch } from "../../../hooks/useAppDispatch";
import { useAppSelector } from "../../../hooks/useAppSelector";
import { useWindowSize } from "../../../hooks/useWindowSize";
import { rootActions } from "../../../state/actions/rootActions";

const DeThiComapareList = () => {
  const dispatch = useAppDispatch();
  const { height } = useWindowSize();
  const { deThiCompares } = useAppSelector((x) => x.deThi.deThi);

  return (
    <Box sx={{ width: 250, p: 2, border: "1px solid #ccc", borderRadius: 2 }}>
      <Text text="So sánh đề thi" sx={{ fontWeight: "bold", fontSize: 16 }} />
      <Box sx={{ height: `${height - 120}px`, overflow: "auto" }}>
        <ActionList showDividers variant="full">
          {deThiCompares.map((item) => (
            <ActionList.Item
              key={item.id}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Box sx={{ display: "flex", flexDirection: "column", flex: 1 }}>
                <Box>
                  <Text text={item.name} sx={{ fontWeight: "bold" }} />
                  <br />
                  <Text text={item.ten_mon} />
                </Box>
              </Box>
              <ActionList.TrailingVisual>
                <Button
                  leadingVisual={TrashIcon}
                  onClick={() => {
                    dispatch(rootActions.deThi.deThi.REMOVE_COMPARE(item));
                  }}
                  size="small"
                  variant="danger"
                />
              </ActionList.TrailingVisual>
            </ActionList.Item>
          ))}
        </ActionList>
      </Box>
      <Box sx={{ mt: 2, display: "flex", gap: 1 }}>
        <Button
          text="So sánh"
          leadingVisual={ZapIcon}
          size="small"
          variant="primary"
          block
          onClick={() => {
            dispatch(rootActions.deThi.deThi.SHOW_COMPARE_MODAL(undefined));
          }}
        />
        <Button
          text="Đóng"
          leadingVisual={XIcon}
          size="small"
          variant="danger"
          onClick={() => {
            dispatch(rootActions.deThi.deThi.REMOVEALL_COMPARE(undefined));
          }}
        />
      </Box>
    </Box>
  );
};

export default DeThiComapareList;
