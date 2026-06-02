import { motion } from 'framer-motion';

interface HandWrittenTitleProps {
  title?: string;
  subtitle?: string;
}

function HandWrittenTitle({
  title = 'Hand Written',
  subtitle = 'Optional subtitle',
}: HandWrittenTitleProps) {
  const draw = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { duration: 2.5, ease: [0.43, 0.13, 0.23, 0.96] },
        opacity: { duration: 0.5 },
      },
    },
  };

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '900px',
        margin: '0 auto',
        minHeight: '150px',
        padding: '20px 18px',
      }}
    >
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <motion.svg
          width="100%"
          height="100%"
          viewBox="0 0 1200 320"
          initial="hidden"
          animate="visible"
          style={{ width: '100%', height: '100%' }}
        >
          <title>KokonutUI</title>
          <motion.path
            d="M 110 118
               C 45 205, 72 285, 600 286
               C 1128 285, 1155 205, 1090 118
               C 1025 35, 832 28, 600 36
               C 368 28, 175 35, 110 118"
            fill="none"
            strokeWidth="10"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            variants={draw}
            style={{ color: 'rgba(255, 74, 87, 0.96)' }}
          />
        </motion.svg>
      </div>

      <div
        style={{
          position: 'relative',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          gap: '6px',
        }}
      >
        <motion.h1
          style={{
            fontSize: 'clamp(1.1rem, 2.5vw, 1.75rem)',
            color: '#ff6675',
            letterSpacing: '-0.02em',
            fontWeight: 600,
            lineHeight: 1.2,
            maxWidth: '100%',
            padding: '0 24px',
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          {title}
        </motion.h1>

        {subtitle ? (
          <motion.p
            style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.8)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            {subtitle}
          </motion.p>
        ) : null}
      </div>
    </div>
  );
}

export { HandWrittenTitle };
