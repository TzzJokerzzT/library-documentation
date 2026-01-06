import { Button, ButtonGroup } from '@lzzjokerzzl/react-ui-components';

export const ShowCodeButtonGroup = ({
  showCode,
  onToggle,
}: {
  showCode: boolean;
  onToggle: () => void;
}) => {
  return (
    <ButtonGroup isAttached className="mb-4" variant="ghost" disableAnimation>
      <Button onClick={onToggle} disabled={!showCode}>
        Preview
      </Button>
      <Button onClick={onToggle} disabled={showCode}>
        Code
      </Button>
    </ButtonGroup>
  );
};
