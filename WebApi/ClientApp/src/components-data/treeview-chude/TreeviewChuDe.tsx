import { Box, TreeView } from "@primer/react";
import { PlusIcon, SearchIcon, VersionsIcon } from "@primer/octicons-react";
import TextInput from "../../components-ui/text-input";
import { useDebounce } from "use-debounce";
import { useMemo, useState } from "react";
import styles from "./TreeviewChuDe.module.css";
import Button from "../../components-ui/button";
import { rootActions } from "../../state/actions/rootActions";
import { ISMT_ChuDe } from "../../model/respone/category/ISMT_ChuDe";
import { useChuDe } from "../../hooks/useChuDe";
import ChuDeEditModal from "../../pages/category/chu-de/ChuDeEditModal";
import { useAppDispatch } from "../../hooks/useAppDispatch";

export interface ITreeviewChuDeFocusedValue {
  id: number;
}

export interface ITreeviewChuDeProps {
  focusedValue?: ITreeviewChuDeFocusedValue;
  onFocusedChange: (focused_data: ITreeviewChuDeFocusedValue) => void;
  height?: number;
  id_nhomcauhoi: number;
}

const buildTree = (nodes: ISMT_ChuDe[], parentId = 0): ISMT_ChuDe[] => {
  const map = new Map<number, ISMT_ChuDe & { children: ISMT_ChuDe[] }>();
  nodes.forEach((node) => map.set(node.id, { ...node, children: [] }));
  const roots: ISMT_ChuDe[] = [];

  map.forEach((node) => {
    if (node.parent_id === parentId) {
      roots.push(node);
    } else {
      const parent = map.get(node.parent_id);
      if (parent) {
        (parent as any).children.push(node);
      }
    }
  });

  return roots;
};

const TreeviewChuDe = (props: ITreeviewChuDeProps) => {
  const { focusedValue, id_nhomcauhoi } = props;
  const { chuDes, isShowEditModal } = useChuDe(id_nhomcauhoi);
  const [searchKey, setSearchKey] = useState<string>("");
  const [searchKeyDelayed] = useDebounce(searchKey.toLowerCase(), 300);
  const dispatch = useAppDispatch();
  const filteredList = useMemo(() => {
    if (searchKeyDelayed === "") return chuDes;
    return chuDes.filter((x) =>
      x.name.toLowerCase().includes(searchKeyDelayed)
    );
  }, [chuDes, searchKeyDelayed]);
  const treeData = useMemo(() => buildTree(filteredList), [filteredList]);
  const renderTree = (nodes: ISMT_ChuDe[]) => {
    return nodes.map((node) => {
      const key = `chude_${node.id}`;
      const isFocused = focusedValue?.id === node.id;
      const children = (node as any).children || [];

      return (
        <TreeView.Item
          key={key}
          id={key}
          current={isFocused}
          defaultExpanded={focusedValue?.id === node.id}
          onSelect={() => props.onFocusedChange({ id: node.id })}
        >
          <Box
            className={styles.nodeContent}
            sx={{
              display: "flex",
            }}
          >
            <TreeView.LeadingVisual>
              <VersionsIcon />
            </TreeView.LeadingVisual>
            <Box sx={{ pl: 2 }}>{node.name}</Box>
          </Box>
          {children.length > 0 && (
            <TreeView.SubTree>{renderTree(children)}</TreeView.SubTree>
          )}
        </TreeView.Item>
      );
    });
  };

  return (
    <Box sx={{ borderRight: "1px solid #ccc", pr: 2 }}>
      <Box
        sx={{
          mb: 1,
          display: "flex",
          gap: 1,
        }}
      >
        <TextInput
          placeholder="Tìm kiếm"
          trailingVisual={SearchIcon}
          block
          onChange={(e) => setSearchKey(e.target.value)}
          sx={{ flex: 1 }}
        />
        <Button
          variant="primary"
          leadingVisual={PlusIcon}
          text="Thêm"
          onClick={() => {
            dispatch(
              rootActions.category.chuDe.SHOW_EDIT_MODAL({
                id_nhomcauhoi: props.id_nhomcauhoi,
              } as ISMT_ChuDe)
            );
          }}
        />
      </Box>
      <Box
        sx={{
          height: props.height || 400,
          overflowY: "auto",
          pr: 3,
          pl: 2,
        }}
      >
        <TreeView aria-label="ChuDeTree">{renderTree(treeData)}</TreeView>
      </Box>
      {isShowEditModal && <ChuDeEditModal />}
    </Box>
  );
};

export default TreeviewChuDe;
