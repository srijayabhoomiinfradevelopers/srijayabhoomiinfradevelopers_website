import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { renderSeo } from '../config/seo.js';

export default function Seo() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    document.head.querySelectorAll('[data-site-seo]').forEach((node) => node.remove());
    const template = document.createElement('template');
    template.innerHTML = renderSeo(pathname);
    document.head.append(template.content);
  }, [pathname]);
  return null;
}
