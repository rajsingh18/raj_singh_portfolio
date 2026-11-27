const reportWebVitals = onPerfEntry => {
  if (onPerfEntry && onPerfEntry instanceof Function) {
    try {
      import('web-vitals').then(({ onCLS, onFID, onFCP, onLCP, onTTFB }) => {
        if (onCLS) onCLS(onPerfEntry);
        if (onFID) onFID(onPerfEntry);
        if (onFCP) onFCP(onPerfEntry);
        if (onLCP) onLCP(onPerfEntry);
        if (onTTFB) onTTFB(onPerfEntry);
      }).catch(() => {});
    } catch (e) {}
  }
};

export default reportWebVitals;
