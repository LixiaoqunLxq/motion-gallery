import React from 'react';
export function LocalImage({fill,priority,quality,placeholder,blurDataURL,unoptimized,loader,...props}) {
  return <img {...props} style={{...(fill?{position:'absolute',inset:0,width:'100%',height:'100%'}:{}),...props.style}}/>;
}
export function LocalLink({prefetch,replace,scroll,legacyBehavior,passHref,...props}) {
  return <a {...props} onClick={event=>{event.preventDefault(); props.onClick?.(event)}}/>;
}
