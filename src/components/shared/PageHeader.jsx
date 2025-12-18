import React from 'react';
import { motion } from 'framer-motion';

export default function PageHeader({ icon: Icon, title, subtitle, gradient = "from-indigo-600 to-violet-600" }) {
  return (
    <div className="relative py-20 px-6 bg-gradient-to-br from-slate-50 via-indigo-50/30 to-white overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-100/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-orange-100/50 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      
      <div className="relative max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          {Icon && (
            <div className={`inline-flex p-5 rounded-3xl bg-gradient-to-br ${gradient} shadow-xl shadow-indigo-200/50 mb-8`}>
              <Icon className="w-10 h-10 text-white" />
            </div>
          )}
        </motion.div>
        
        <motion.h1 
          className="text-4xl md:text-5xl font-bold text-slate-900 mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {title}
        </motion.h1>
        
        {subtitle && (
          <motion.p 
            className="text-xl text-slate-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </div>
  );
}