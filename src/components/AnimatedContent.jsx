import { motion, useReducedMotion } from 'framer-motion';

const MotionDiv = motion.div;

const AnimatedContent = ({
  children,
  distance = 120,
  direction = 'vertical',
  reverse = false,
  duration = 0.65,
  ease = 'easeInOut',
  initialOpacity = 0,
  animateOpacity = true,
  scale = 1,
  delay = 0,
  animateOnMount = false,
  viewportAmount = 0.05,
  className = '',
  style,
  ...props
}) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className={className} style={style} {...props}>
        {children}
      </div>
    );
  }

  const axis = direction === 'horizontal' ? 'x' : 'y';
  const offset = reverse ? -distance : distance;

  const initial = {
    [axis]: offset,
    opacity: animateOpacity ? initialOpacity : 1,
    scale,
  };

  const target = {
    [axis]: 0,
    opacity: 1,
    scale: 1,
    transition: {
      duration,
      ease,
      delay,
    },
  };

  return (
    <MotionDiv
      className={className}
      style={style}
      initial={initial}
      animate={animateOnMount ? target : undefined}
      whileInView={animateOnMount ? undefined : target}
      viewport={animateOnMount ? undefined : { once: true, amount: viewportAmount }}
      {...props}
    >
      {children}
    </MotionDiv>
  );
};

export default AnimatedContent;
