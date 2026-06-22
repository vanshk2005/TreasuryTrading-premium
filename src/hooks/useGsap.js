import { useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * useGsap — Creates a GSAP context scoped to a ref element.
 * Automatically cleans up on unmount to prevent memory leaks.
 * 
 * @param {Function} callback - Receives (ctx, element) where ctx is gsap.context
 * @param {Array} deps - Dependency array for re-running the effect
 * @returns {React.RefObject} - Ref to attach to the container element
 */
export const useGsap = (callback, deps = []) => {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;

    const ctx = gsap.context(() => {
      callback(ctx, ref.current);
    }, ref.current);

    return () => ctx.revert();
  }, deps);

  return ref;
};

export default useGsap;
