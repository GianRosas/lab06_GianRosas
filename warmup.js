const original = { name: 'Knox', km: 2.8 };
const alias = original;
const copy  = { ...original };
alias.km = 99;   // 99  is the original. we update the object
copy.km  = 1;    // still 99. we just copy it and changing the value from teh copy object

const outer   = { name: 'X', meta: { tags: ['steep'] } };
const shallow = { ...outer };
shallow.meta.tags.push('rocky');     // ['steep', 'rocky']
outer.meta === shallow.meta          //true
//console.log({ x: 1 } === { x: 1 });  // false 
