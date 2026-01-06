import { useShowCode } from '@/hooks/useShowCode';
import { ShowCodeButtonGroup } from '@/share/ShowCodeButtonGroup';
import {
  ButtonGroup,
  Button,
  FadeContainer,
} from '@lzzjokerzzl/react-ui-components';
import { GroupButtonCodeButton } from './Code/GroupButtonCodeButton';

export const GroupButtons = () => {
  const { showCode, toggleCodeVisibility } = useShowCode();

  return (
    <section>
      <h2 className="text-2xl font-semibold text-foreground-900 dark:text-foreground-200 mb-4">
        Icon Buttons
      </h2>
      <ShowCodeButtonGroup
        showCode={showCode}
        onToggle={toggleCodeVisibility}
      />

      {showCode ? (
        <GroupButtonCodeButton />
      ) : (
        <FadeContainer
          trigger="inView"
          duration={0.8}
          blur
          blurAmount={5}
          className="mb-4"
        >
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-medium text-foreground-900 dark:text-foreground-200 mb-2">
                Regular Group
              </h3>
              <ButtonGroup>
                <Button>First</Button>
                <Button>Second</Button>
                <Button>Third</Button>
              </ButtonGroup>
            </div>

            <div>
              <h3 className="text-lg font-medium text-foreground-900 dark:text-foreground-200 mb-2">
                Attached Group
              </h3>
              <ButtonGroup isAttached>
                <Button>First</Button>
                <Button>Second</Button>
                <Button>Third</Button>
              </ButtonGroup>
            </div>

            <div>
              <h3 className="text-lg font-medium text-foreground-900 dark:text-foreground-200 mb-2">
                Outlined Group
              </h3>
              <ButtonGroup variant="outline" color="primary">
                <Button>First</Button>
                <Button>Second</Button>
                <Button>Third</Button>
              </ButtonGroup>
            </div>
          </div>
        </FadeContainer>
      )}
    </section>
  );
};
