import React from "react";

interface OpenInvitationButtonProps {
  onOpen: () => void;
  disabled?: boolean;
}

export const OpenInvitationButton: React.FC<OpenInvitationButtonProps> = ({
  onOpen,
  disabled = false,
}) => {
  return (
    <div className="open-btn-anchor">
      <button
        type="button"
        className="open-invitation-btn"
        onClick={onOpen}
        disabled={disabled}
        aria-label="Open Invitation"
      >
        <span className="open-invitation-btn__label">OPEN INVITATION</span>
      </button>
    </div>
  );
};
