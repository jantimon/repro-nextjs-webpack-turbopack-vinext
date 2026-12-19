import { useId, useState, type DragEvent } from "react";
import { css, styled } from "@yak/react";
import {
  colors,
  fontSize,
  fontWeight,
  motion,
  radius,
  spacing,
  truncate,
  visuallyHidden,
} from "@example/theme";

type FileInputProps = {
  label: string;
  accept?: string;
  multiple?: boolean;
  onChange: (files: File[]) => void;
  hint?: string;
};

export function FileInput({ label, accept, multiple = false, onChange, hint }: FileInputProps) {
  const id = useId();
  const [files, setFiles] = useState<File[]>([]);
  const [dragging, setDragging] = useState(false);

  const choose = (list: FileList | null) => {
    const chosen = list ? Array.from(list) : [];
    const next = multiple ? chosen : chosen.slice(0, 1);
    setFiles(next);
    onChange(next);
  };

  const onDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setDragging(false);
    choose(event.dataTransfer.files);
  };

  return (
    <div>
      <DropZone
        htmlFor={id}
        $dragging={dragging}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
      >
        <input
          id={id}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={(event) => choose(event.target.files)}
        />
        <strong>{label}</strong>
        <span>Drop {multiple ? "files" : "a file"} here or click to browse</span>
        {hint && <small>{hint}</small>}
      </DropZone>
      {files.length > 0 && (
        <FileList aria-label="Chosen files">
          {files.map((file) => (
            <FileName key={`${file.name}-${file.size}`}>
              {file.name} ({Math.max(1, Math.round(file.size / 1024))} KB)
            </FileName>
          ))}
        </FileList>
      )}
    </div>
  );
}

const DropZone = styled.label<{ $dragging: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${spacing.xs};
  padding: ${spacing.xl} ${spacing.lg};
  border: 2px dashed ${colors.borderStrong};
  border-radius: ${radius.md};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
  text-align: center;
  cursor: pointer;
  transition:
    border-color ${motion.fast},
    background-color ${motion.fast};

  & > input {
    ${visuallyHidden};
  }

  & > input:focus-visible ~ strong {
    outline: 2px solid ${colors.focus};
    outline-offset: 2px;
  }

  & > strong {
    color: ${colors.text};
    font-weight: ${fontWeight.bold};
  }

  & > small {
    font-size: ${fontSize.xs};
  }

  &:hover {
    border-color: ${colors.primary};
  }

  ${({ $dragging }) =>
    $dragging &&
    css`
      border-color: ${colors.primary};
      background: ${colors.primarySubtle};
    `}
`;

const FileList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xs};
  margin: ${spacing.sm} 0 0;
  padding: 0;
  list-style: none;
`;

const FileName = styled.li`
  ${truncate};
  padding: ${spacing.xs} ${spacing.sm};
  border-radius: ${radius.sm};
  background: ${colors.surfaceRaised};
  color: ${colors.text};
  font-size: ${fontSize.xs};
`;
