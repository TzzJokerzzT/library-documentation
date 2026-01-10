import { useShowCode } from '@/hooks/useShowCode';
import { ShowCodeButtonGroup } from '@/share/ShowCodeButtonGroup';
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  FadeContainer,
  Button,
  Avatar,
  Chip,
} from '@lzzjokerzzl/react-ui-components';
import { ComposeCardCode } from './Code/ComposedCardCode';

export const ComposedCard = () => {
  const { showCode, toggleCodeVisibility } = useShowCode();

  const skill: string[] = ['React', 'TypeScript', 'Node.js'];

  return (
    <section>
      <h2 className="text-2xl font-semibold text-foreground-900 dark:text-foreground-200 mb-4">
        Composed Cards
      </h2>
      <ShowCodeButtonGroup
        showCode={showCode}
        onToggle={toggleCodeVisibility}
      />

      {showCode ? (
        <ComposeCardCode />
      ) : (
        <FadeContainer
          trigger="inView"
          duration={0.8}
          blur
          blurAmount={5}
          className="mb-4"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card
              variant="elevated"
              color="primary"
              size="lg"
              radius="xl"
              isHoverable
            >
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Avatar color="primary" name="Jhon Doe" />
                  <div>
                    <h3 className="font-semibold text-foreground-600">
                      John Doe
                    </h3>
                    <p className="text-sm text-foreground-300">
                      Software Engineer
                    </p>
                  </div>
                </div>
                <Button disableAnimation variant="faded" color="default">
                  ⚙️
                </Button>
              </CardHeader>

              <CardBody>
                <p className="text-foreground-300 mb-4">
                  Passionate developer with 5+ years of experience in React and
                  TypeScript.
                </p>
                <div className="flex flex-wrap gap-2">
                  {skill.map((skill) => (
                    <Chip key={skill} color="primary" variant="flat" size="sm">
                      {skill}
                    </Chip>
                  ))}
                </div>
              </CardBody>

              <CardFooter>
                <Button variant="bordered" size="sm">
                  Message
                </Button>
                <Button size="sm">Connect</Button>
              </CardFooter>
            </Card>

            <Card variant="bordered" color="default" isHoverable>
              <CardHeader>
                <h3 className="text-lg font-semibold line-clamp-2">
                  Building Reusable Components with TypeScript
                </h3>
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                  Technology
                </span>
              </CardHeader>

              <CardBody>
                <p className="text-gray-600 mb-4">
                  Learn how to create flexible, type-safe components that can be
                  reused across your entire application...
                </p>
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-1">⭐ 4.8/5</span>
                  <span className="text-gray-500">5 min read</span>
                </div>
              </CardBody>

              <CardFooter>
                <Button className="text-gray-600 hover:text-gray-800">
                  🤍 Save
                </Button>
                <Button className="px-4 py-2 text-sm bg-gray-900 text-white rounded-lg hover:bg-gray-800">
                  Read More
                </Button>
              </CardFooter>
            </Card>
          </div>
        </FadeContainer>
      )}
    </section>
  );
};
