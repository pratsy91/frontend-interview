// Module 3-2: Advanced DOM Solutions

export const solutions = {
  'get-elements-by-tag-name-hierarchy': {
    code: `/**
 * getElementsByTagNameHierarchy
 * Gets all DOM elements matching a tag hierarchy
 */
function getElementsByTagNameHierarchy(hierarchy) {
  if (!hierarchy || hierarchy.length === 0) {
    return [];
  }
  
  const results = [];
  const root = document.documentElement;
  
  function matchesHierarchy(element, tags, index = 0) {
    if (index >= tags.length) {
      return true; // All tags matched
    }
    
    const currentTag = tags[index].toUpperCase();
    
    // Check if current element matches
    if (element.tagName === currentTag || currentTag === '*') {
      // Try to match remaining tags in children
      for (const child of element.children) {
        if (matchesHierarchy(child, tags, index + 1)) {
          return true;
        }
      }
      
      // If this is the last tag, we found a match
      if (index === tags.length - 1) {
        return true;
      }
    }
    
    // Continue searching in children
    for (const child of element.children) {
      if (matchesHierarchy(child, tags, index)) {
        return true;
      }
    }
    
    return false;
  }
  
  function findElements(element, tags, index = 0, path = []) {
    if (index >= tags.length) {
      // Found complete match
      results.push(path[path.length - 1]);
      return;
    }
    
    const currentTag = tags[index].toUpperCase();
    
    for (const child of element.children) {
      if (child.tagName === currentTag || currentTag === '*') {
        const newPath = [...path, child];
        
        if (index === tags.length - 1) {
          // Last tag in hierarchy, add to results
          results.push(child);
        } else {
          // Continue searching deeper
          findElements(child, tags, index + 1, newPath);
        }
      }
      
      // Also search in children for current level
      findElements(child, tags, index, path);
    }
  }
  
  const tags = Array.isArray(hierarchy) ? hierarchy : hierarchy.split(' > ');
  findElements(root, tags);
  
  return results;
}

// Alternative implementation with better performance
function getElementsByTagNameHierarchy(hierarchy) {
  if (!hierarchy || hierarchy.length === 0) return [];
  
  const tags = Array.isArray(hierarchy) ? hierarchy : hierarchy.split(' > ');
  const results = [];
  
  function traverse(element, tagIndex = 0) {
    if (tagIndex >= tags.length) {
      results.push(element);
      return;
    }
    
    const currentTag = tags[tagIndex].toUpperCase();
    const children = Array.from(element.children);
    
    for (const child of children) {
      if (child.tagName === currentTag || currentTag === '*') {
        if (tagIndex === tags.length - 1) {
          // Last tag, add to results
          results.push(child);
        } else {
          // Continue with next tag in hierarchy
          traverse(child, tagIndex + 1);
        }
      }
      
      // Always continue searching in children
      traverse(child, tagIndex);
    }
  }
  
  traverse(document.documentElement);
  return results;
}

// Example usage:
// getElementsByTagNameHierarchy(['div', 'span', 'a']);
// // Returns all <a> elements that are inside <span> inside <div>
// getElementsByTagNameHierarchy('div > span > a');
// // Same as above with string format`,
    explanation: `Get elements by tag name hierarchy finds elements matching a specific parent-child tag sequence. It recursively traverses the DOM, tracking the current position in the hierarchy. When all tags in the hierarchy match, the element is added to results.`
  },

  'table-of-contents': {
    code: `/**
 * Table of Contents
 * Constructs a table of contents from an HTML document
 */
function generateTableOfContents(container = document) {
  const headings = container.querySelectorAll('h1, h2, h3, h4, h5, h6');
  const toc = [];
  const stack = [];
  
  headings.forEach((heading, index) => {
    const level = parseInt(heading.tagName.charAt(1));
    const id = heading.id || \`heading-\${index}\`;
    const text = heading.textContent.trim();
    
    // Add ID if not present
    if (!heading.id) {
      heading.id = id;
    }
    
    const item = {
      level,
      id,
      text,
      children: []
    };
    
    // Remove items from stack that are at same or deeper level
    while (stack.length > 0 && stack[stack.length - 1].level >= level) {
      stack.pop();
    }
    
    // Add to appropriate parent
    if (stack.length === 0) {
      toc.push(item);
    } else {
      stack[stack.length - 1].children.push(item);
    }
    
    stack.push(item);
  });
  
  return toc;
}

// Generate HTML TOC
function generateTableOfContentsHTML(container = document) {
  const toc = generateTableOfContents(container);
  
  function renderTOC(items, depth = 0) {
    if (items.length === 0) return '';
    
    const indent = '  '.repeat(depth);
    let html = \`\${indent}<ul>\`;
    
    items.forEach(item => {
      html += \`\\n\${indent}  <li>\`;
      html += \`<a href="#\${item.id}">\${escapeHTML(item.text)}</a>\`;
      
      if (item.children.length > 0) {
        html += '\\n' + renderTOC(item.children, depth + 1);
        html += \`\\n\${indent}  \`;
      }
      
      html += '</li>';
    });
    
    html += \`\\n\${indent}</ul>\`;
    return html;
  }
  
  return renderTOC(toc);
}

// Generate nested structure
function generateTableOfContents(container = document, options = {}) {
  const {
    minLevel = 1,
    maxLevel = 6,
    includeIds = true,
    generateIds = true
  } = options;
  
  const selector = Array.from({ length: maxLevel - minLevel + 1 }, (_, i) => {
    return \`h\${minLevel + i}\`;
  }).join(', ');
  
  const headings = container.querySelectorAll(selector);
  const toc = [];
  const stack = [{ level: minLevel - 1, children: toc }];
  
  headings.forEach((heading, index) => {
    const level = parseInt(heading.tagName.charAt(1));
    let id = heading.id;
    
    if (!id && generateIds) {
      id = \`toc-\${heading.textContent.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-\${index}\`;
      heading.id = id;
    }
    
    const item = {
      level,
      text: heading.textContent.trim(),
      id: includeIds ? id : undefined,
      children: []
    };
    
    // Find appropriate parent in stack
    while (stack.length > 1 && stack[stack.length - 1].level >= level) {
      stack.pop();
    }
    
    stack[stack.length - 1].children.push(item);
    stack.push(item);
  });
  
  return toc;
}

function escapeHTML(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Example usage:
// const toc = generateTableOfContents(document);
// // Returns nested structure:
// // [{ level: 1, text: 'Introduction', id: 'intro', children: [...] }]
// 
// const tocHTML = generateTableOfContentsHTML(document);
// // Returns HTML string for rendering`,
    explanation: `Table of contents extracts all headings from a document and creates a nested structure reflecting the heading hierarchy. It uses a stack to track the current nesting level, automatically generates IDs if missing, and can output both data structures and HTML.`
  }
};

