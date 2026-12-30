import { useState, useRef, useEffect, type KeyboardEvent } from "react";
import { cn } from "@/utils/cn";
import UpCaretIcon from "@/icons/UpCaretIcon";

interface MessageInputProps {
  value?: string;
  onChange?: (value: string) => void;
  onSend?: (message: string) => void;
  onAttachment?: () => void;
  onSkills?: () => void;
  onMoreOptions?: () => void;
  onUploadFile?: () => void;
  onUploadImage?: () => void;
  onBrowseSkills?: () => void;
  onManageSkills?: () => void;
  onWebSearch?: () => void;
  onDeepResearch?: () => void;
  placeholder?: string;
  disabled?: boolean;
  expandable?: boolean;
  className?: string;
}

function MessageInput({
  value,
  onChange,
  onSend,
  onAttachment,
  onSkills,
  onMoreOptions,
  onUploadFile,
  onUploadImage,
  onBrowseSkills,
  onManageSkills,
  onWebSearch,
  onDeepResearch,
  placeholder = "Ask anything...",
  disabled = false,
  expandable = false,
  className,
}: MessageInputProps) {
  const [inputValue, setInputValue] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);

  const menuRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const message = value ?? inputValue;

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
        setActiveSubmenu(null);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const textarea = textareaRef.current;

    if (!textarea) return;

    if (!expandable) {
      textarea.style.height = "40px";
      textarea.style.overflowY = "hidden";
      return;
    }

    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, 160)}px`;
    textarea.style.overflowY = textarea.scrollHeight > 160 ? "auto" : "hidden";
  }, [message, expandable]);

  function handleChange(nextValue: string) {
    if (value === undefined) {
      setInputValue(nextValue);
    }

    onChange?.(nextValue);
  }

  function handleSend() {
    const trimmedMessage = message.trim();

    if (!trimmedMessage || disabled) return;

    onSend?.(trimmedMessage);

    if (value === undefined) {
      setInputValue("");
    }

    onChange?.("");

    if (textareaRef.current) {
      textareaRef.current.style.height = expandable ? "40px" : "40px";
      textareaRef.current.style.overflowY = "hidden";
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  }

  function handleOptionClick(callback?: () => void) {
    callback?.();
    setMenuOpen(false);
    setActiveSubmenu(null);
  }

  const menuItemClass =
    "flex w-full items-center justify-between gap-4 rounded-lg px-3 py-2 text-left text-sm text-neutral-700 hover:bg-neutral-100 focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0";

  const submenuItemClass =
    "w-full rounded-lg px-3 py-2 text-left text-sm text-neutral-700 hover:bg-neutral-100 focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0";

  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-md border border-neutral-200 bg-white p-3",
        className,
      )}
    >
      <textarea
        ref={textareaRef}
        value={message}
        onChange={(event) => handleChange(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        disabled={disabled}
        rows={1}
        className={cn(
          "min-h-10 w-full resize-none bg-transparent text-sm leading-6 text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-0 disabled:cursor-not-allowed",
          expandable ? "max-h-40 overflow-y-hidden" : "h-10 overflow-hidden",
        )}
      />

      <div className="flex flex-row items-center justify-between">
        <div ref={menuRef} className="relative flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setMenuOpen((prev) => !prev);
              setActiveSubmenu(null);
            }}
            disabled={disabled}
            aria-label="Open options"
            aria-expanded={menuOpen}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-neutral-600 hover:bg-neutral-100 focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <UpCaretIcon size="16px" />
          </button>

          {menuOpen && (
            <div className="absolute bottom-full left-0 z-50 mb-2 min-w-48 rounded-xl border border-neutral-200 bg-white p-1 shadow-lg">
              <div className="relative">
                <button
                  type="button"
                  onClick={() =>
                    setActiveSubmenu(
                      activeSubmenu === "attachment" ? null : "attachment",
                    )
                  }
                  className={menuItemClass}
                >
                  Attachment
                  <span className="text-lg leading-none text-neutral-400">
                    ›
                  </span>
                </button>

                {activeSubmenu === "attachment" && (
                  <div className="absolute bottom-0 left-full z-50 ml-1 min-w-44 rounded-xl border border-neutral-200 bg-white p-1 shadow-lg">
                    <button
                      type="button"
                      onClick={() =>
                        handleOptionClick(onUploadFile ?? onAttachment)
                      }
                      className={submenuItemClass}
                    >
                      Upload file
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleOptionClick(onUploadImage ?? onAttachment)
                      }
                      className={submenuItemClass}
                    >
                      Upload image
                    </button>
                  </div>
                )}
              </div>

              <div className="relative">
                <button
                  type="button"
                  onClick={() =>
                    setActiveSubmenu(
                      activeSubmenu === "skills" ? null : "skills",
                    )
                  }
                  className={menuItemClass}
                >
                  Skills
                  <span className="text-lg leading-none text-neutral-400">
                    ›
                  </span>
                </button>

                {activeSubmenu === "skills" && (
                  <div className="absolute bottom-0 left-full z-50 ml-1 min-w-44 rounded-xl border border-neutral-200 bg-white p-1 shadow-lg">
                    <button
                      type="button"
                      onClick={() =>
                        handleOptionClick(onBrowseSkills ?? onSkills)
                      }
                      className={submenuItemClass}
                    >
                      Browse skills
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleOptionClick(onManageSkills ?? onSkills)
                      }
                      className={submenuItemClass}
                    >
                      Manage skills
                    </button>
                  </div>
                )}
              </div>

              <div className="relative">
                <button
                  type="button"
                  onClick={() =>
                    setActiveSubmenu(activeSubmenu === "more" ? null : "more")
                  }
                  className={menuItemClass}
                >
                  More options
                  <span className="text-lg leading-none text-neutral-400">
                    ›
                  </span>
                </button>

                {activeSubmenu === "more" && (
                  <div className="absolute bottom-0 left-full z-50 ml-1 min-w-44 rounded-xl border border-neutral-200 bg-white p-1 shadow-lg">
                    <button
                      type="button"
                      onClick={() =>
                        handleOptionClick(onWebSearch ?? onMoreOptions)
                      }
                      className={submenuItemClass}
                    >
                      Web search
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleOptionClick(onDeepResearch ?? onMoreOptions)
                      }
                      className={submenuItemClass}
                    >
                      Deep research
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={handleSend}
          disabled={!message.trim() || disabled}
          className="flex h-9 cursor-pointer items-center justify-center rounded-full bg-neutral-900 px-4 text-sm font-medium text-white hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-40 focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0"
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default MessageInput;
