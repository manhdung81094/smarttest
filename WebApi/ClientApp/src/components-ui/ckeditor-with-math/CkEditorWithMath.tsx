import React, { useRef, useEffect } from "react";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import "mathlive";
import "mathlive/static.css";
import type { MathfieldElement } from "mathlive";

interface MyEditorProps {
  field: {
    value: string;
    onChange: (val: string) => void;
  };
}

const CkEditorWithMath: React.FC<MyEditorProps> = ({ field }) => {
  const editorRef = useRef<any>(null);
  const mathfieldRef = useRef<MathfieldElement | null>(null);

  useEffect(() => {
    const el = document.getElementById("mf") as MathfieldElement | null;
    if (el) {
      mathfieldRef.current = el;
    }
  }, []);

  // Hàm chèn công thức vào CKEditor
  const insertLatex = () => {
    const latex = mathfieldRef.current?.getValue() ?? "";
    if (!latex || !editorRef.current) return;

    const editor = editorRef.current;

    editor.model.change((writer: any) => {
      // Công thức block với $$...$$ để MathJax render
      const insertText = `$$${latex}$$`;

      // Chèn tại vị trí con trỏ hiện tại
      editor.model.insertContent(
        writer.createText(insertText),
        editor.model.document.selection
      );
    });

    // Cập nhật lại state form
    field.onChange(editor.getData());
  };

  return (
    <div>
      {/* CKEditor */}
      <CKEditor
        editor={ClassicEditor as any}
        data={field.value}
        onReady={(editor: any) => {
          editorRef.current = editor;
        }}
        onChange={(_event: any, editor: any) => {
          const value = editor.getData();
          field.onChange(value);
        }}
      />

      {/* MathLive math-field */}
      <div style={{ marginTop: 12 }}>
        <math-field
          id="mf"
          virtual-keyboard-mode="onfocus"
          style={{ fontSize: 18, minWidth: "100%" }}
        ></math-field>

        <div style={{ marginTop: 8 }}>
          <button type="button" onClick={insertLatex}>
            Chèn công thức
          </button>
          <button
            type="button"
            onClick={() =>
              mathfieldRef.current?.executeCommand("showVirtualKeyboard")
            }
            style={{ marginLeft: 8 }}
          >
            Hiện bàn phím ảo
          </button>
          <button
            type="button"
            onClick={() =>
              mathfieldRef.current?.executeCommand("hideVirtualKeyboard")
            }
            style={{ marginLeft: 8 }}
          >
            Ẩn bàn phím ảo
          </button>
        </div>
      </div>
    </div>
  );
};

export default CkEditorWithMath;
