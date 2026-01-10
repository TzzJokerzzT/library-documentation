import { useShowCode } from '@/hooks/useShowCode';
import { ShowCodeButtonGroup } from '@/share/ShowCodeButtonGroup';
import {
  useToast,
  Button,
  FadeContainer,
} from '@lzzjokerzzl/react-ui-components';
import { CustomIconToastCode } from './Code/CustomIconToastCode';

export const CustomToast = () => {
  const { showCode, toggleCodeVisibility } = useShowCode();
  const { toast } = useToast();

  return (
    <section>
      <h2 className="text-2xl font-semibold text-foreground-900 dark:text-foreground-200 mb-4">
        Custom icon
      </h2>
      <ShowCodeButtonGroup
        showCode={showCode}
        onToggle={toggleCodeVisibility}
      />

      {showCode ? (
        <CustomIconToastCode />
      ) : (
        <FadeContainer
          trigger="inView"
          duration={0.8}
          blur
          blurAmount={5}
          className="mb-4"
        >
          <div className="flex gap-4 flex-wrap">
            <Button
              onClick={() =>
                toast('Toast with custom icon', {
                  icon: (
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ),
                })
              }
              color="warning"
            >
              Custom Icon
            </Button>
            <Button
              onClick={() =>
                toast('Toast without icon', {
                  icon: false,
                })
              }
              color="secondary"
            >
              No Icon
            </Button>
          </div>
        </FadeContainer>
      )}
    </section>
  );
};
