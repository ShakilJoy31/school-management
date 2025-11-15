"use client"

import React, { useState } from 'react';
import {
  Box,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Image from 'next/image';
import pageLogo from '../../../../../../public/assets/faq_image.webp'

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const FAQPage: React.FC<{ faqs: FAQItem[] }> = ({ faqs }) => {
  const [expanded, setExpanded] = useState<string | false>(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const handleChange = (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
    setExpanded(isExpanded ? panel : false);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10,
      },
    },
  };

  const answerVariants = {
    open: {
      height: 'auto',
      opacity: 1,
      transition: {
        height: { duration: 0.3, ease: "easeInOut" },
        opacity: { duration: 0.2, delay: 0.1, ease: "easeIn" },
      },
    },
    closed: {
      height: 0,
      opacity: 0,
      transition: {
        height: { duration: 0.3, ease: "easeInOut" },
        opacity: { duration: 0.1, ease: "easeOut" },
      },
    },
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: isMobile ? 'column' : 'row',
        minHeight: '100vh',
        width: '100%',
        overflow: 'hidden',
      }}
    >
       {/* Logo/Image Section - Fixed full height */}
      <Box
        sx={{
          width: isMobile ? '100%' : '50%',
          height: isMobile ? '40vh' : '100vh',
          position: 'relative',
          backgroundColor: theme.palette.background.default,
          overflow: 'hidden',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
          component={motion.div}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Image
            src={pageLogo}
            alt="FAQ Logo"
            fill
            style={{
              objectFit: 'cover',
              objectPosition: 'center',
            }}
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </Box>
      </Box>

      {/* FAQ Content Section */}
      <Box
        sx={{
          width: isMobile ? '100%' : '50%',
          height: isMobile ? 'auto' : '100vh',
          padding: isMobile ? theme.spacing(3) : theme.spacing(6),
          display: 'flex',
          flexDirection: 'column',
          overflowY: 'auto',
          backgroundColor: '#f8fafc', // Light gray background for contrast
        }}
        component={motion.div}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Fixed position header that won't move */}
        <Box sx={{ 
          position: 'sticky', 
          top: 0, 
          zIndex: 1, 
          pb: 2,
          backgroundColor: '#f8fafc', // Match content background
        }}>
          <Typography
            variant="h3"
            component={motion.h1}
            gutterBottom
            sx={{
              fontWeight: 700,
              color: '#035140', // Primary color for text
            }}
            variants={itemVariants}
          >
            Frequently Asked Questions
          </Typography>
        </Box>

        <Box
          sx={{
            width: '100%',
            maxWidth: '800px',
            flex: 1,
          }}
        >
          {faqs.map((faq) => (
            <Accordion
              key={faq.id}
              expanded={expanded === faq.id}
              onChange={handleChange(faq.id)}
              sx={{
                marginBottom: theme.spacing(2),
                borderRadius: '8px !important',
                overflow: 'hidden',
                boxShadow: '0 2px 8px rgba(3, 81, 64, 0.1)', // Shadow with primary color tint
                '&:before': {
                  display: 'none',
                },
                '&.Mui-expanded': {
                  margin: theme.spacing(2, 0),
                },
                borderLeft: '4px solid #035140', // Primary color accent border
              }}
              component={motion.div}
              variants={itemVariants}
            >
              <AccordionSummary
                expandIcon={
                  <motion.div
                    animate={{
                      rotate: expanded === faq.id ? 180 : 0,
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    <ExpandMoreIcon sx={{ color: expanded === faq.id ? 'white' : '#035140' }} /> {/* Primary color icon */}
                  </motion.div>
                }
                sx={{
                  backgroundColor: expanded === faq.id
                    ? '#035140' // Primary color when expanded
                    : '#ffffff', // White when collapsed
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: '#e0f2f1', // Light teal hover
                  },
                  '&.Mui-expanded': {
                    backgroundColor: '#035140', // Primary color when expanded
                  },
                }}
              >
                <Typography
                  variant="h6"
                  component="h2"
                  sx={{
                    fontWeight: 600,
                    color: expanded === faq.id
                      ? '#ffffff' // White text when expanded
                      : '#035140', // Primary color text when collapsed
                  }}
                >
                  {faq.question}
                </Typography>
              </AccordionSummary>

              <AnimatePresence initial={false}>
                {expanded === faq.id && (
                  <motion.div
                    variants={answerVariants}
                    initial="closed"
                    animate="open"
                    exit="closed"
                  >
                    <AccordionDetails
                      sx={{
                        backgroundColor: '#f8fafc', // Light gray background
                        padding: theme.spacing(3),
                        borderTop: '1px solid #e2e8f0', // Subtle border
                      }}
                    >
                      <Typography variant="body1" sx={{ color: '#035140' }}> {/* Primary color text */}
                        {faq.answer}
                      </Typography>
                    </AccordionDetails>
                  </motion.div>
                )}
              </AnimatePresence>
            </Accordion>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default FAQPage;