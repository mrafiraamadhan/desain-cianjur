var Ey=Object.create;var Tf=Object.defineProperty;var Ty=Object.getOwnPropertyDescriptor;var Ay=Object.getOwnPropertyNames;var Ry=Object.getPrototypeOf,Cy=Object.prototype.hasOwnProperty;var Iy=(s,e)=>()=>{try{return e||s((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},Py=(s,e)=>{for(var t in e)Tf(s,t,{get:e[t],enumerable:!0})},Ly=(s,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of Ay(e))!Cy.call(s,i)&&i!==t&&Tf(s,i,{get:()=>e[i],enumerable:!(n=Ty(e,i))||n.enumerable});return s};var Dy=(s,e,t)=>(t=s!=null?Ey(Ry(s)):{},Ly(e||!s||!s.__esModule?Tf(t,"default",{value:s,enumerable:!0}):t,s));var ey=Iy((i0,s0)=>{(function(s,e){typeof i0=="object"&&typeof s0<"u"?s0.exports=e():typeof define=="function"&&define.amd?define(e):(s=typeof globalThis<"u"?globalThis:s||self,s.polygonClipping=e())})(i0,(function(){"use strict";function s(H,y){var x={label:0,sent:function(){if(R[0]&1)throw R[1];return R[1]},trys:[],ops:[]},E,P,R,W;return W={next:V(0),throw:V(1),return:V(2)},typeof Symbol=="function"&&(W[Symbol.iterator]=function(){return this}),W;function V(z){return function(ee){return G([z,ee])}}function G(z){if(E)throw new TypeError("Generator is already executing.");for(;x;)try{if(E=1,P&&(R=z[0]&2?P.return:z[0]?P.throw||((R=P.return)&&R.call(P),0):P.next)&&!(R=R.call(P,z[1])).done)return R;switch(P=0,R&&(z=[z[0]&2,R.value]),z[0]){case 0:case 1:R=z;break;case 4:return x.label++,{value:z[1],done:!1};case 5:x.label++,P=z[1],z=[0];continue;case 7:z=x.ops.pop(),x.trys.pop();continue;default:if(R=x.trys,!(R=R.length>0&&R[R.length-1])&&(z[0]===6||z[0]===2)){x=0;continue}if(z[0]===3&&(!R||z[1]>R[0]&&z[1]<R[3])){x.label=z[1];break}if(z[0]===6&&x.label<R[1]){x.label=R[1],R=z;break}if(R&&x.label<R[2]){x.label=R[2],x.ops.push(z);break}R[2]&&x.ops.pop(),x.trys.pop();continue}z=y.call(H,x)}catch(ee){z=[6,ee],P=0}finally{E=R=0}if(z[0]&5)throw z[1];return{value:z[0]?z[1]:void 0,done:!0}}}var e=(function(){function H(y,x){this.next=null,this.key=y,this.data=x,this.left=null,this.right=null}return H})();function t(H,y){return H>y?1:H<y?-1:0}function n(H,y,x){for(var E=new e(null,null),P=E,R=E;;){var W=x(H,y.key);if(W<0){if(y.left===null)break;if(x(H,y.left.key)<0){var V=y.left;if(y.left=V.right,V.right=y,y=V,y.left===null)break}R.left=y,R=y,y=y.left}else if(W>0){if(y.right===null)break;if(x(H,y.right.key)>0){var V=y.right;if(y.right=V.left,V.left=y,y=V,y.right===null)break}P.right=y,P=y,y=y.right}else break}return P.right=y.left,R.left=y.right,y.left=E.right,y.right=E.left,y}function i(H,y,x,E){var P=new e(H,y);if(x===null)return P.left=P.right=null,P;x=n(H,x,E);var R=E(H,x.key);return R<0?(P.left=x.left,P.right=x,x.left=null):R>=0&&(P.right=x.right,P.left=x,x.right=null),P}function r(H,y,x){var E=null,P=null;if(y){y=n(H,y,x);var R=x(y.key,H);R===0?(E=y.left,P=y.right):R<0?(P=y.right,y.right=null,E=y):(E=y.left,y.left=null,P=y)}return{left:E,right:P}}function o(H,y,x){return y===null?H:(H===null||(y=n(H.key,y,x),y.left=H),y)}function a(H,y,x,E,P){if(H){E(""+y+(x?"\u2514\u2500\u2500 ":"\u251C\u2500\u2500 ")+P(H)+`
`);var R=y+(x?"    ":"\u2502   ");H.left&&a(H.left,R,!1,E,P),H.right&&a(H.right,R,!0,E,P)}}var l=(function(){function H(y){y===void 0&&(y=t),this._root=null,this._size=0,this._comparator=y}return H.prototype.insert=function(y,x){return this._size++,this._root=i(y,x,this._root,this._comparator)},H.prototype.add=function(y,x){var E=new e(y,x);this._root===null&&(E.left=E.right=null,this._size++,this._root=E);var P=this._comparator,R=n(y,this._root,P),W=P(y,R.key);return W===0?this._root=R:(W<0?(E.left=R.left,E.right=R,R.left=null):W>0&&(E.right=R.right,E.left=R,R.right=null),this._size++,this._root=E),this._root},H.prototype.remove=function(y){this._root=this._remove(y,this._root,this._comparator)},H.prototype._remove=function(y,x,E){var P;if(x===null)return null;x=n(y,x,E);var R=E(y,x.key);return R===0?(x.left===null?P=x.right:(P=n(y,x.left,E),P.right=x.right),this._size--,P):x},H.prototype.pop=function(){var y=this._root;if(y){for(;y.left;)y=y.left;return this._root=n(y.key,this._root,this._comparator),this._root=this._remove(y.key,this._root,this._comparator),{key:y.key,data:y.data}}return null},H.prototype.findStatic=function(y){for(var x=this._root,E=this._comparator;x;){var P=E(y,x.key);if(P===0)return x;P<0?x=x.left:x=x.right}return null},H.prototype.find=function(y){return this._root&&(this._root=n(y,this._root,this._comparator),this._comparator(y,this._root.key)!==0)?null:this._root},H.prototype.contains=function(y){for(var x=this._root,E=this._comparator;x;){var P=E(y,x.key);if(P===0)return!0;P<0?x=x.left:x=x.right}return!1},H.prototype.forEach=function(y,x){for(var E=this._root,P=[],R=!1;!R;)E!==null?(P.push(E),E=E.left):P.length!==0?(E=P.pop(),y.call(x,E),E=E.right):R=!0;return this},H.prototype.range=function(y,x,E,P){for(var R=[],W=this._comparator,V=this._root,G;R.length!==0||V;)if(V)R.push(V),V=V.left;else{if(V=R.pop(),G=W(V.key,x),G>0)break;if(W(V.key,y)>=0&&E.call(P,V))return this;V=V.right}return this},H.prototype.keys=function(){var y=[];return this.forEach(function(x){var E=x.key;return y.push(E)}),y},H.prototype.values=function(){var y=[];return this.forEach(function(x){var E=x.data;return y.push(E)}),y},H.prototype.min=function(){return this._root?this.minNode(this._root).key:null},H.prototype.max=function(){return this._root?this.maxNode(this._root).key:null},H.prototype.minNode=function(y){if(y===void 0&&(y=this._root),y)for(;y.left;)y=y.left;return y},H.prototype.maxNode=function(y){if(y===void 0&&(y=this._root),y)for(;y.right;)y=y.right;return y},H.prototype.at=function(y){for(var x=this._root,E=!1,P=0,R=[];!E;)if(x)R.push(x),x=x.left;else if(R.length>0){if(x=R.pop(),P===y)return x;P++,x=x.right}else E=!0;return null},H.prototype.next=function(y){var x=this._root,E=null;if(y.right){for(E=y.right;E.left;)E=E.left;return E}for(var P=this._comparator;x;){var R=P(y.key,x.key);if(R===0)break;R<0?(E=x,x=x.left):x=x.right}return E},H.prototype.prev=function(y){var x=this._root,E=null;if(y.left!==null){for(E=y.left;E.right;)E=E.right;return E}for(var P=this._comparator;x;){var R=P(y.key,x.key);if(R===0)break;R<0?x=x.left:(E=x,x=x.right)}return E},H.prototype.clear=function(){return this._root=null,this._size=0,this},H.prototype.toList=function(){return u(this._root)},H.prototype.load=function(y,x,E){x===void 0&&(x=[]),E===void 0&&(E=!1);var P=y.length,R=this._comparator;if(E&&f(y,x,0,P-1,R),this._root===null)this._root=c(y,x,0,P),this._size=P;else{var W=m(this.toList(),h(y,x),R);P=this._size+P,this._root=d({head:W},0,P)}return this},H.prototype.isEmpty=function(){return this._root===null},Object.defineProperty(H.prototype,"size",{get:function(){return this._size},enumerable:!0,configurable:!0}),Object.defineProperty(H.prototype,"root",{get:function(){return this._root},enumerable:!0,configurable:!0}),H.prototype.toString=function(y){y===void 0&&(y=function(E){return String(E.key)});var x=[];return a(this._root,"",!0,function(E){return x.push(E)},y),x.join("")},H.prototype.update=function(y,x,E){var P=this._comparator,R=r(y,this._root,P),W=R.left,V=R.right;P(y,x)<0?V=i(x,E,V,P):W=i(x,E,W,P),this._root=o(W,V,P)},H.prototype.split=function(y){return r(y,this._root,this._comparator)},H.prototype[Symbol.iterator]=function(){var y,x,E;return s(this,function(P){switch(P.label){case 0:y=this._root,x=[],E=!1,P.label=1;case 1:return E?[3,6]:y===null?[3,2]:(x.push(y),y=y.left,[3,5]);case 2:return x.length===0?[3,4]:(y=x.pop(),[4,y]);case 3:return P.sent(),y=y.right,[3,5];case 4:E=!0,P.label=5;case 5:return[3,1];case 6:return[2]}})},H})();function c(H,y,x,E){var P=E-x;if(P>0){var R=x+Math.floor(P/2),W=H[R],V=y[R],G=new e(W,V);return G.left=c(H,y,x,R),G.right=c(H,y,R+1,E),G}return null}function h(H,y){for(var x=new e(null,null),E=x,P=0;P<H.length;P++)E=E.next=new e(H[P],y[P]);return E.next=null,x.next}function u(H){for(var y=H,x=[],E=!1,P=new e(null,null),R=P;!E;)y?(x.push(y),y=y.left):x.length>0?(y=R=R.next=x.pop(),y=y.right):E=!0;return R.next=null,P.next}function d(H,y,x){var E=x-y;if(E>0){var P=y+Math.floor(E/2),R=d(H,y,P),W=H.head;return W.left=R,H.head=H.head.next,W.right=d(H,P+1,x),W}return null}function m(H,y,x){for(var E=new e(null,null),P=E,R=H,W=y;R!==null&&W!==null;)x(R.key,W.key)<0?(P.next=R,R=R.next):(P.next=W,W=W.next),P=P.next;return R!==null?P.next=R:W!==null&&(P.next=W),E.next}function f(H,y,x,E,P){if(!(x>=E)){for(var R=H[x+E>>1],W=x-1,V=E+1;;){do W++;while(P(H[W],R)<0);do V--;while(P(H[V],R)>0);if(W>=V)break;var G=H[W];H[W]=H[V],H[V]=G,G=y[W],y[W]=y[V],y[V]=G}f(H,y,x,V,P),f(H,y,V+1,E,P)}}let _=(H,y)=>H.ll.x<=y.x&&y.x<=H.ur.x&&H.ll.y<=y.y&&y.y<=H.ur.y,p=(H,y)=>{if(y.ur.x<H.ll.x||H.ur.x<y.ll.x||y.ur.y<H.ll.y||H.ur.y<y.ll.y)return null;let x=H.ll.x<y.ll.x?y.ll.x:H.ll.x,E=H.ur.x<y.ur.x?H.ur.x:y.ur.x,P=H.ll.y<y.ll.y?y.ll.y:H.ll.y,R=H.ur.y<y.ur.y?H.ur.y:y.ur.y;return{ll:{x,y:P},ur:{x:E,y:R}}},g=Number.EPSILON;g===void 0&&(g=Math.pow(2,-52));let v=g*g,b=(H,y)=>{if(-g<H&&H<g&&-g<y&&y<g)return 0;let x=H-y;return x*x<v*H*y?0:H<y?-1:1};class S{constructor(){this.reset()}reset(){this.xRounder=new A,this.yRounder=new A}round(y,x){return{x:this.xRounder.round(y),y:this.yRounder.round(x)}}}class A{constructor(){this.tree=new l,this.round(0)}round(y){let x=this.tree.add(y),E=this.tree.prev(x);if(E!==null&&b(x.key,E.key)===0)return this.tree.remove(y),E.key;let P=this.tree.next(x);return P!==null&&b(x.key,P.key)===0?(this.tree.remove(y),P.key):y}}let T=new S,M=11102230246251565e-32,w=134217729,D=(3+8*M)*M;function C(H,y,x,E,P){let R,W,V,G,z=y[0],ee=E[0],q=0,L=0;ee>z==ee>-z?(R=z,z=y[++q]):(R=ee,ee=E[++L]);let Y=0;if(q<H&&L<x)for(ee>z==ee>-z?(W=z+R,V=R-(W-z),z=y[++q]):(W=ee+R,V=R-(W-ee),ee=E[++L]),R=W,V!==0&&(P[Y++]=V);q<H&&L<x;)ee>z==ee>-z?(W=R+z,G=W-R,V=R-(W-G)+(z-G),z=y[++q]):(W=R+ee,G=W-R,V=R-(W-G)+(ee-G),ee=E[++L]),R=W,V!==0&&(P[Y++]=V);for(;q<H;)W=R+z,G=W-R,V=R-(W-G)+(z-G),z=y[++q],R=W,V!==0&&(P[Y++]=V);for(;L<x;)W=R+ee,G=W-R,V=R-(W-G)+(ee-G),ee=E[++L],R=W,V!==0&&(P[Y++]=V);return(R!==0||Y===0)&&(P[Y++]=R),Y}function B(H,y){let x=y[0];for(let E=1;E<H;E++)x+=y[E];return x}function F(H){return new Float64Array(H)}let k=(3+16*M)*M,X=(2+12*M)*M,$=(9+64*M)*M*M,te=F(4),J=F(8),le=F(12),ne=F(16),oe=F(4);function Me(H,y,x,E,P,R,W){let V,G,z,ee,q,L,Y,ie,re,pe,fe,Le,de,ke,Pe,xe,$e,pt,qt=H-P,Wn=x-P,On=y-R,si=E-R;ke=qt*si,L=w*qt,Y=L-(L-qt),ie=qt-Y,L=w*si,re=L-(L-si),pe=si-re,Pe=ie*pe-(ke-Y*re-ie*re-Y*pe),xe=On*Wn,L=w*On,Y=L-(L-On),ie=On-Y,L=w*Wn,re=L-(L-Wn),pe=Wn-re,$e=ie*pe-(xe-Y*re-ie*re-Y*pe),fe=Pe-$e,q=Pe-fe,te[0]=Pe-(fe+q)+(q-$e),Le=ke+fe,q=Le-ke,de=ke-(Le-q)+(fe-q),fe=de-xe,q=de-fe,te[1]=de-(fe+q)+(q-xe),pt=Le+fe,q=pt-Le,te[2]=Le-(pt-q)+(fe-q),te[3]=pt;let pi=B(4,te),Bs=X*W;if(pi>=Bs||-pi>=Bs||(q=H-qt,V=H-(qt+q)+(q-P),q=x-Wn,z=x-(Wn+q)+(q-P),q=y-On,G=y-(On+q)+(q-R),q=E-si,ee=E-(si+q)+(q-R),V===0&&G===0&&z===0&&ee===0)||(Bs=$*W+D*Math.abs(pi),pi+=qt*ee+si*V-(On*z+Wn*G),pi>=Bs||-pi>=Bs))return pi;ke=V*si,L=w*V,Y=L-(L-V),ie=V-Y,L=w*si,re=L-(L-si),pe=si-re,Pe=ie*pe-(ke-Y*re-ie*re-Y*pe),xe=G*Wn,L=w*G,Y=L-(L-G),ie=G-Y,L=w*Wn,re=L-(L-Wn),pe=Wn-re,$e=ie*pe-(xe-Y*re-ie*re-Y*pe),fe=Pe-$e,q=Pe-fe,oe[0]=Pe-(fe+q)+(q-$e),Le=ke+fe,q=Le-ke,de=ke-(Le-q)+(fe-q),fe=de-xe,q=de-fe,oe[1]=de-(fe+q)+(q-xe),pt=Le+fe,q=pt-Le,oe[2]=Le-(pt-q)+(fe-q),oe[3]=pt;let ps=C(4,te,4,oe,J);ke=qt*ee,L=w*qt,Y=L-(L-qt),ie=qt-Y,L=w*ee,re=L-(L-ee),pe=ee-re,Pe=ie*pe-(ke-Y*re-ie*re-Y*pe),xe=On*z,L=w*On,Y=L-(L-On),ie=On-Y,L=w*z,re=L-(L-z),pe=z-re,$e=ie*pe-(xe-Y*re-ie*re-Y*pe),fe=Pe-$e,q=Pe-fe,oe[0]=Pe-(fe+q)+(q-$e),Le=ke+fe,q=Le-ke,de=ke-(Le-q)+(fe-q),fe=de-xe,q=de-fe,oe[1]=de-(fe+q)+(q-xe),pt=Le+fe,q=pt-Le,oe[2]=Le-(pt-q)+(fe-q),oe[3]=pt;let Za=C(ps,J,4,oe,le);ke=V*ee,L=w*V,Y=L-(L-V),ie=V-Y,L=w*ee,re=L-(L-ee),pe=ee-re,Pe=ie*pe-(ke-Y*re-ie*re-Y*pe),xe=G*z,L=w*G,Y=L-(L-G),ie=G-Y,L=w*z,re=L-(L-z),pe=z-re,$e=ie*pe-(xe-Y*re-ie*re-Y*pe),fe=Pe-$e,q=Pe-fe,oe[0]=Pe-(fe+q)+(q-$e),Le=ke+fe,q=Le-ke,de=ke-(Le-q)+(fe-q),fe=de-xe,q=de-fe,oe[1]=de-(fe+q)+(q-xe),pt=Le+fe,q=pt-Le,oe[2]=Le-(pt-q)+(fe-q),oe[3]=pt;let bu=C(Za,le,4,oe,ne);return ne[bu-1]}function Ne(H,y,x,E,P,R){let W=(y-R)*(x-P),V=(H-P)*(E-R),G=W-V,z=Math.abs(W+V);return Math.abs(G)>=k*z?G:-Me(H,y,x,E,P,R,z)}let je=(H,y)=>H.x*y.y-H.y*y.x,ce=(H,y)=>H.x*y.x+H.y*y.y,Te=(H,y,x)=>{let E=Ne(H.x,H.y,y.x,y.y,x.x,x.y);return E>0?-1:E<0?1:0},Ue=H=>Math.sqrt(ce(H,H)),Xe=(H,y,x)=>{let E={x:y.x-H.x,y:y.y-H.y},P={x:x.x-H.x,y:x.y-H.y};return je(P,E)/Ue(P)/Ue(E)},Re=(H,y,x)=>{let E={x:y.x-H.x,y:y.y-H.y},P={x:x.x-H.x,y:x.y-H.y};return ce(P,E)/Ue(P)/Ue(E)},We=(H,y,x)=>y.y===0?null:{x:H.x+y.x/y.y*(x-H.y),y:x},Nt=(H,y,x)=>y.x===0?null:{x,y:H.y+y.y/y.x*(x-H.x)},Ze=(H,y,x,E)=>{if(y.x===0)return Nt(x,E,H.x);if(E.x===0)return Nt(H,y,x.x);if(y.y===0)return We(x,E,H.y);if(E.y===0)return We(H,y,x.y);let P=je(y,E);if(P==0)return null;let R={x:x.x-H.x,y:x.y-H.y},W=je(R,y)/P,V=je(R,E)/P,G=H.x+V*y.x,z=x.x+W*E.x,ee=H.y+V*y.y,q=x.y+W*E.y,L=(G+z)/2,Y=(ee+q)/2;return{x:L,y:Y}};class Je{static compare(y,x){let E=Je.comparePoints(y.point,x.point);return E!==0?E:(y.point!==x.point&&y.link(x),y.isLeft!==x.isLeft?y.isLeft?1:-1:he.compare(y.segment,x.segment))}static comparePoints(y,x){return y.x<x.x?-1:y.x>x.x?1:y.y<x.y?-1:y.y>x.y?1:0}constructor(y,x){y.events===void 0?y.events=[this]:y.events.push(this),this.point=y,this.isLeft=x}link(y){if(y.point===this.point)throw new Error("Tried to link already linked events");let x=y.point.events;for(let E=0,P=x.length;E<P;E++){let R=x[E];this.point.events.push(R),R.point=this.point}this.checkForConsuming()}checkForConsuming(){let y=this.point.events.length;for(let x=0;x<y;x++){let E=this.point.events[x];if(E.segment.consumedBy===void 0)for(let P=x+1;P<y;P++){let R=this.point.events[P];R.consumedBy===void 0&&E.otherSE.point.events===R.otherSE.point.events&&E.segment.consume(R.segment)}}}getAvailableLinkedEvents(){let y=[];for(let x=0,E=this.point.events.length;x<E;x++){let P=this.point.events[x];P!==this&&!P.segment.ringOut&&P.segment.isInResult()&&y.push(P)}return y}getLeftmostComparator(y){let x=new Map,E=P=>{let R=P.otherSE;x.set(P,{sine:Xe(this.point,y.point,R.point),cosine:Re(this.point,y.point,R.point)})};return(P,R)=>{x.has(P)||E(P),x.has(R)||E(R);let{sine:W,cosine:V}=x.get(P),{sine:G,cosine:z}=x.get(R);return W>=0&&G>=0?V<z?1:V>z?-1:0:W<0&&G<0?V<z?-1:V>z?1:0:G<W?-1:G>W?1:0}}}let _t=0;class he{static compare(y,x){let E=y.leftSE.point.x,P=x.leftSE.point.x,R=y.rightSE.point.x,W=x.rightSE.point.x;if(W<E)return 1;if(R<P)return-1;let V=y.leftSE.point.y,G=x.leftSE.point.y,z=y.rightSE.point.y,ee=x.rightSE.point.y;if(E<P){if(G<V&&G<z)return 1;if(G>V&&G>z)return-1;let q=y.comparePoint(x.leftSE.point);if(q<0)return 1;if(q>0)return-1;let L=x.comparePoint(y.rightSE.point);return L!==0?L:-1}if(E>P){if(V<G&&V<ee)return-1;if(V>G&&V>ee)return 1;let q=x.comparePoint(y.leftSE.point);if(q!==0)return q;let L=y.comparePoint(x.rightSE.point);return L<0?1:L>0?-1:1}if(V<G)return-1;if(V>G)return 1;if(R<W){let q=x.comparePoint(y.rightSE.point);if(q!==0)return q}if(R>W){let q=y.comparePoint(x.rightSE.point);if(q<0)return 1;if(q>0)return-1}if(R!==W){let q=z-V,L=R-E,Y=ee-G,ie=W-P;if(q>L&&Y<ie)return 1;if(q<L&&Y>ie)return-1}return R>W?1:R<W||z<ee?-1:z>ee?1:y.id<x.id?-1:y.id>x.id?1:0}constructor(y,x,E,P){this.id=++_t,this.leftSE=y,y.segment=this,y.otherSE=x,this.rightSE=x,x.segment=this,x.otherSE=y,this.rings=E,this.windings=P}static fromRing(y,x,E){let P,R,W,V=Je.comparePoints(y,x);if(V<0)P=y,R=x,W=1;else if(V>0)P=x,R=y,W=-1;else throw new Error(`Tried to create degenerate segment at [${y.x}, ${y.y}]`);let G=new Je(P,!0),z=new Je(R,!1);return new he(G,z,[E],[W])}replaceRightSE(y){this.rightSE=y,this.rightSE.segment=this,this.rightSE.otherSE=this.leftSE,this.leftSE.otherSE=this.rightSE}bbox(){let y=this.leftSE.point.y,x=this.rightSE.point.y;return{ll:{x:this.leftSE.point.x,y:y<x?y:x},ur:{x:this.rightSE.point.x,y:y>x?y:x}}}vector(){return{x:this.rightSE.point.x-this.leftSE.point.x,y:this.rightSE.point.y-this.leftSE.point.y}}isAnEndpoint(y){return y.x===this.leftSE.point.x&&y.y===this.leftSE.point.y||y.x===this.rightSE.point.x&&y.y===this.rightSE.point.y}comparePoint(y){if(this.isAnEndpoint(y))return 0;let x=this.leftSE.point,E=this.rightSE.point,P=this.vector();if(x.x===E.x)return y.x===x.x?0:y.x<x.x?1:-1;let R=(y.y-x.y)/P.y,W=x.x+R*P.x;if(y.x===W)return 0;let V=(y.x-x.x)/P.x,G=x.y+V*P.y;return y.y===G?0:y.y<G?-1:1}getIntersection(y){let x=this.bbox(),E=y.bbox(),P=p(x,E);if(P===null)return null;let R=this.leftSE.point,W=this.rightSE.point,V=y.leftSE.point,G=y.rightSE.point,z=_(x,V)&&this.comparePoint(V)===0,ee=_(E,R)&&y.comparePoint(R)===0,q=_(x,G)&&this.comparePoint(G)===0,L=_(E,W)&&y.comparePoint(W)===0;if(ee&&z)return L&&!q?W:!L&&q?G:null;if(ee)return q&&R.x===G.x&&R.y===G.y?null:R;if(z)return L&&W.x===V.x&&W.y===V.y?null:V;if(L&&q)return null;if(L)return W;if(q)return G;let Y=Ze(R,this.vector(),V,y.vector());return Y===null||!_(P,Y)?null:T.round(Y.x,Y.y)}split(y){let x=[],E=y.events!==void 0,P=new Je(y,!0),R=new Je(y,!1),W=this.rightSE;this.replaceRightSE(R),x.push(R),x.push(P);let V=new he(P,W,this.rings.slice(),this.windings.slice());return Je.comparePoints(V.leftSE.point,V.rightSE.point)>0&&V.swapEvents(),Je.comparePoints(this.leftSE.point,this.rightSE.point)>0&&this.swapEvents(),E&&(P.checkForConsuming(),R.checkForConsuming()),x}swapEvents(){let y=this.rightSE;this.rightSE=this.leftSE,this.leftSE=y,this.leftSE.isLeft=!0,this.rightSE.isLeft=!1;for(let x=0,E=this.windings.length;x<E;x++)this.windings[x]*=-1}consume(y){let x=this,E=y;for(;x.consumedBy;)x=x.consumedBy;for(;E.consumedBy;)E=E.consumedBy;let P=he.compare(x,E);if(P!==0){if(P>0){let R=x;x=E,E=R}if(x.prev===E){let R=x;x=E,E=R}for(let R=0,W=E.rings.length;R<W;R++){let V=E.rings[R],G=E.windings[R],z=x.rings.indexOf(V);z===-1?(x.rings.push(V),x.windings.push(G)):x.windings[z]+=G}E.rings=null,E.windings=null,E.consumedBy=x,E.leftSE.consumedBy=x.leftSE,E.rightSE.consumedBy=x.rightSE}}prevInResult(){return this._prevInResult!==void 0?this._prevInResult:(this.prev?this.prev.isInResult()?this._prevInResult=this.prev:this._prevInResult=this.prev.prevInResult():this._prevInResult=null,this._prevInResult)}beforeState(){if(this._beforeState!==void 0)return this._beforeState;if(!this.prev)this._beforeState={rings:[],windings:[],multiPolys:[]};else{let y=this.prev.consumedBy||this.prev;this._beforeState=y.afterState()}return this._beforeState}afterState(){if(this._afterState!==void 0)return this._afterState;let y=this.beforeState();this._afterState={rings:y.rings.slice(0),windings:y.windings.slice(0),multiPolys:[]};let x=this._afterState.rings,E=this._afterState.windings,P=this._afterState.multiPolys;for(let V=0,G=this.rings.length;V<G;V++){let z=this.rings[V],ee=this.windings[V],q=x.indexOf(z);q===-1?(x.push(z),E.push(ee)):E[q]+=ee}let R=[],W=[];for(let V=0,G=x.length;V<G;V++){if(E[V]===0)continue;let z=x[V],ee=z.poly;if(W.indexOf(ee)===-1)if(z.isExterior)R.push(ee);else{W.indexOf(ee)===-1&&W.push(ee);let q=R.indexOf(z.poly);q!==-1&&R.splice(q,1)}}for(let V=0,G=R.length;V<G;V++){let z=R[V].multiPoly;P.indexOf(z)===-1&&P.push(z)}return this._afterState}isInResult(){if(this.consumedBy)return!1;if(this._isInResult!==void 0)return this._isInResult;let y=this.beforeState().multiPolys,x=this.afterState().multiPolys;switch(Tt.type){case"union":{let E=y.length===0,P=x.length===0;this._isInResult=E!==P;break}case"intersection":{let E,P;y.length<x.length?(E=y.length,P=x.length):(E=x.length,P=y.length),this._isInResult=P===Tt.numMultiPolys&&E<P;break}case"xor":{let E=Math.abs(y.length-x.length);this._isInResult=E%2===1;break}case"difference":{let E=P=>P.length===1&&P[0].isSubject;this._isInResult=E(y)!==E(x);break}default:throw new Error(`Unrecognized operation type found ${Tt.type}`)}return this._isInResult}}class ye{constructor(y,x,E){if(!Array.isArray(y)||y.length===0)throw new Error("Input geometry is not a valid Polygon or MultiPolygon");if(this.poly=x,this.isExterior=E,this.segments=[],typeof y[0][0]!="number"||typeof y[0][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let P=T.round(y[0][0],y[0][1]);this.bbox={ll:{x:P.x,y:P.y},ur:{x:P.x,y:P.y}};let R=P;for(let W=1,V=y.length;W<V;W++){if(typeof y[W][0]!="number"||typeof y[W][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let G=T.round(y[W][0],y[W][1]);G.x===R.x&&G.y===R.y||(this.segments.push(he.fromRing(R,G,this)),G.x<this.bbox.ll.x&&(this.bbox.ll.x=G.x),G.y<this.bbox.ll.y&&(this.bbox.ll.y=G.y),G.x>this.bbox.ur.x&&(this.bbox.ur.x=G.x),G.y>this.bbox.ur.y&&(this.bbox.ur.y=G.y),R=G)}(P.x!==R.x||P.y!==R.y)&&this.segments.push(he.fromRing(R,P,this))}getSweepEvents(){let y=[];for(let x=0,E=this.segments.length;x<E;x++){let P=this.segments[x];y.push(P.leftSE),y.push(P.rightSE)}return y}}class _e{constructor(y,x){if(!Array.isArray(y))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");this.exteriorRing=new ye(y[0],this,!0),this.bbox={ll:{x:this.exteriorRing.bbox.ll.x,y:this.exteriorRing.bbox.ll.y},ur:{x:this.exteriorRing.bbox.ur.x,y:this.exteriorRing.bbox.ur.y}},this.interiorRings=[];for(let E=1,P=y.length;E<P;E++){let R=new ye(y[E],this,!1);R.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=R.bbox.ll.x),R.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=R.bbox.ll.y),R.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=R.bbox.ur.x),R.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=R.bbox.ur.y),this.interiorRings.push(R)}this.multiPoly=x}getSweepEvents(){let y=this.exteriorRing.getSweepEvents();for(let x=0,E=this.interiorRings.length;x<E;x++){let P=this.interiorRings[x].getSweepEvents();for(let R=0,W=P.length;R<W;R++)y.push(P[R])}return y}}class Oe{constructor(y,x){if(!Array.isArray(y))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");try{typeof y[0][0][0]=="number"&&(y=[y])}catch{}this.polys=[],this.bbox={ll:{x:Number.POSITIVE_INFINITY,y:Number.POSITIVE_INFINITY},ur:{x:Number.NEGATIVE_INFINITY,y:Number.NEGATIVE_INFINITY}};for(let E=0,P=y.length;E<P;E++){let R=new _e(y[E],this);R.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=R.bbox.ll.x),R.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=R.bbox.ll.y),R.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=R.bbox.ur.x),R.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=R.bbox.ur.y),this.polys.push(R)}this.isSubject=x}getSweepEvents(){let y=[];for(let x=0,E=this.polys.length;x<E;x++){let P=this.polys[x].getSweepEvents();for(let R=0,W=P.length;R<W;R++)y.push(P[R])}return y}}class ve{static factory(y){let x=[];for(let E=0,P=y.length;E<P;E++){let R=y[E];if(!R.isInResult()||R.ringOut)continue;let W=null,V=R.leftSE,G=R.rightSE,z=[V],ee=V.point,q=[];for(;W=V,V=G,z.push(V),V.point!==ee;)for(;;){let L=V.getAvailableLinkedEvents();if(L.length===0){let re=z[0].point,pe=z[z.length-1].point;throw new Error(`Unable to complete output ring starting at [${re.x}, ${re.y}]. Last matching segment found ends at [${pe.x}, ${pe.y}].`)}if(L.length===1){G=L[0].otherSE;break}let Y=null;for(let re=0,pe=q.length;re<pe;re++)if(q[re].point===V.point){Y=re;break}if(Y!==null){let re=q.splice(Y)[0],pe=z.splice(re.index);pe.unshift(pe[0].otherSE),x.push(new ve(pe.reverse()));continue}q.push({index:z.length,point:V.point});let ie=V.getLeftmostComparator(W);G=L.sort(ie)[0].otherSE;break}x.push(new ve(z))}return x}constructor(y){this.events=y;for(let x=0,E=y.length;x<E;x++)y[x].segment.ringOut=this;this.poly=null}getGeom(){let y=this.events[0].point,x=[y];for(let z=1,ee=this.events.length-1;z<ee;z++){let q=this.events[z].point,L=this.events[z+1].point;Te(q,y,L)!==0&&(x.push(q),y=q)}if(x.length===1)return null;let E=x[0],P=x[1];Te(E,y,P)===0&&x.shift(),x.push(x[0]);let R=this.isExteriorRing()?1:-1,W=this.isExteriorRing()?0:x.length-1,V=this.isExteriorRing()?x.length:-1,G=[];for(let z=W;z!=V;z+=R)G.push([x[z].x,x[z].y]);return G}isExteriorRing(){if(this._isExteriorRing===void 0){let y=this.enclosingRing();this._isExteriorRing=y?!y.isExteriorRing():!0}return this._isExteriorRing}enclosingRing(){return this._enclosingRing===void 0&&(this._enclosingRing=this._calcEnclosingRing()),this._enclosingRing}_calcEnclosingRing(){let y=this.events[0];for(let P=1,R=this.events.length;P<R;P++){let W=this.events[P];Je.compare(y,W)>0&&(y=W)}let x=y.segment.prevInResult(),E=x?x.prevInResult():null;for(;;){if(!x)return null;if(!E)return x.ringOut;if(E.ringOut!==x.ringOut)return E.ringOut.enclosingRing()!==x.ringOut?x.ringOut:x.ringOut.enclosingRing();x=E.prevInResult(),E=x?x.prevInResult():null}}}class it{constructor(y){this.exteriorRing=y,y.poly=this,this.interiorRings=[]}addInterior(y){this.interiorRings.push(y),y.poly=this}getGeom(){let y=[this.exteriorRing.getGeom()];if(y[0]===null)return null;for(let x=0,E=this.interiorRings.length;x<E;x++){let P=this.interiorRings[x].getGeom();P!==null&&y.push(P)}return y}}class He{constructor(y){this.rings=y,this.polys=this._composePolys(y)}getGeom(){let y=[];for(let x=0,E=this.polys.length;x<E;x++){let P=this.polys[x].getGeom();P!==null&&y.push(P)}return y}_composePolys(y){let x=[];for(let E=0,P=y.length;E<P;E++){let R=y[E];if(!R.poly)if(R.isExteriorRing())x.push(new it(R));else{let W=R.enclosingRing();W.poly||x.push(new it(W)),W.poly.addInterior(R)}}return x}}class lt{constructor(y){let x=arguments.length>1&&arguments[1]!==void 0?arguments[1]:he.compare;this.queue=y,this.tree=new l(x),this.segments=[]}process(y){let x=y.segment,E=[];if(y.consumedBy)return y.isLeft?this.queue.remove(y.otherSE):this.tree.remove(x),E;let P=y.isLeft?this.tree.add(x):this.tree.find(x);if(!P)throw new Error(`Unable to find segment #${x.id} [${x.leftSE.point.x}, ${x.leftSE.point.y}] -> [${x.rightSE.point.x}, ${x.rightSE.point.y}] in SweepLine tree.`);let R=P,W=P,V,G;for(;V===void 0;)R=this.tree.prev(R),R===null?V=null:R.key.consumedBy===void 0&&(V=R.key);for(;G===void 0;)W=this.tree.next(W),W===null?G=null:W.key.consumedBy===void 0&&(G=W.key);if(y.isLeft){let z=null;if(V){let q=V.getIntersection(x);if(q!==null&&(x.isAnEndpoint(q)||(z=q),!V.isAnEndpoint(q))){let L=this._splitSafely(V,q);for(let Y=0,ie=L.length;Y<ie;Y++)E.push(L[Y])}}let ee=null;if(G){let q=G.getIntersection(x);if(q!==null&&(x.isAnEndpoint(q)||(ee=q),!G.isAnEndpoint(q))){let L=this._splitSafely(G,q);for(let Y=0,ie=L.length;Y<ie;Y++)E.push(L[Y])}}if(z!==null||ee!==null){let q=null;z===null?q=ee:ee===null?q=z:q=Je.comparePoints(z,ee)<=0?z:ee,this.queue.remove(x.rightSE),E.push(x.rightSE);let L=x.split(q);for(let Y=0,ie=L.length;Y<ie;Y++)E.push(L[Y])}E.length>0?(this.tree.remove(x),E.push(y)):(this.segments.push(x),x.prev=V)}else{if(V&&G){let z=V.getIntersection(G);if(z!==null){if(!V.isAnEndpoint(z)){let ee=this._splitSafely(V,z);for(let q=0,L=ee.length;q<L;q++)E.push(ee[q])}if(!G.isAnEndpoint(z)){let ee=this._splitSafely(G,z);for(let q=0,L=ee.length;q<L;q++)E.push(ee[q])}}}this.tree.remove(x)}return E}_splitSafely(y,x){this.tree.remove(y);let E=y.rightSE;this.queue.remove(E);let P=y.split(x);return P.push(E),y.consumedBy===void 0&&this.tree.add(y),P}}let ct=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_QUEUE_SIZE||1e6,bt=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS||1e6;class Z{run(y,x,E){Tt.type=y,T.reset();let P=[new Oe(x,!0)];for(let q=0,L=E.length;q<L;q++)P.push(new Oe(E[q],!1));if(Tt.numMultiPolys=P.length,Tt.type==="difference"){let q=P[0],L=1;for(;L<P.length;)p(P[L].bbox,q.bbox)!==null?L++:P.splice(L,1)}if(Tt.type==="intersection")for(let q=0,L=P.length;q<L;q++){let Y=P[q];for(let ie=q+1,re=P.length;ie<re;ie++)if(p(Y.bbox,P[ie].bbox)===null)return[]}let R=new l(Je.compare);for(let q=0,L=P.length;q<L;q++){let Y=P[q].getSweepEvents();for(let ie=0,re=Y.length;ie<re;ie++)if(R.insert(Y[ie]),R.size>ct)throw new Error("Infinite loop when putting segment endpoints in a priority queue (queue size too big).")}let W=new lt(R),V=R.size,G=R.pop();for(;G;){let q=G.key;if(R.size===V){let Y=q.segment;throw new Error(`Unable to pop() ${q.isLeft?"left":"right"} SweepEvent [${q.point.x}, ${q.point.y}] from segment #${Y.id} [${Y.leftSE.point.x}, ${Y.leftSE.point.y}] -> [${Y.rightSE.point.x}, ${Y.rightSE.point.y}] from queue.`)}if(R.size>ct)throw new Error("Infinite loop when passing sweep line over endpoints (queue size too big).");if(W.segments.length>bt)throw new Error("Infinite loop when passing sweep line over endpoints (too many sweep line segments).");let L=W.process(q);for(let Y=0,ie=L.length;Y<ie;Y++){let re=L[Y];re.consumedBy===void 0&&R.insert(re)}V=R.size,G=R.pop()}T.reset();let z=ve.factory(W.segments);return new He(z).getGeom()}}let Tt=new Z;var Ke={union:function(H){for(var y=arguments.length,x=new Array(y>1?y-1:0),E=1;E<y;E++)x[E-1]=arguments[E];return Tt.run("union",H,x)},intersection:function(H){for(var y=arguments.length,x=new Array(y>1?y-1:0),E=1;E<y;E++)x[E-1]=arguments[E];return Tt.run("intersection",H,x)},xor:function(H){for(var y=arguments.length,x=new Array(y>1?y-1:0),E=1;E<y;E++)x[E-1]=arguments[E];return Tt.run("xor",H,x)},difference:function(H){for(var y=arguments.length,x=new Array(y>1?y-1:0),E=1;E<y;E++)x[E-1]=arguments[E];return Tt.run("difference",H,x)}};return Ke}))});var ue={};Py(ue,{ACESFilmicToneMapping:()=>Dd,AddEquation:()=>ar,AddOperation:()=>Xp,AdditiveAnimationBlendMode:()=>Hd,AdditiveBlending:()=>Ed,AgXToneMapping:()=>Ud,AlphaFormat:()=>Gd,AlwaysCompare:()=>qd,AlwaysDepth:()=>ml,AlwaysStencilFunc:()=>tm,AmbientLight:()=>cc,AnimationAction:()=>_c,AnimationClip:()=>sr,AnimationLoader:()=>zh,AnimationMixer:()=>Qh,AnimationObjectGroup:()=>jh,AnimationUtils:()=>kh,ArcCurve:()=>Ol,ArrayCamera:()=>pc,ArrowHelper:()=>yd,AttachedBindMode:()=>vh,Audio:()=>gc,AudioAnalyser:()=>Jh,AudioContext:()=>Sa,AudioListener:()=>Kh,AudioLoader:()=>Yh,AxesHelper:()=>vd,BackSide:()=>mn,BasicDepthPacking:()=>Qp,BasicShadowMap:()=>Zg,BatchedMesh:()=>Rl,BezierInterpolant:()=>ic,Bone:()=>Qo,BooleanKeyframeTrack:()=>Qi,Box2:()=>yc,Box3:()=>Vt,Box3Helper:()=>xd,BoxGeometry:()=>ci,BoxHelper:()=>gd,BufferAttribute:()=>ot,BufferGeometry:()=>et,BufferGeometryLoader:()=>fc,ByteType:()=>Fd,Cache:()=>Pi,Camera:()=>eo,CameraHelper:()=>md,CanvasTexture:()=>Gr,CapsuleGeometry:()=>Ll,CatmullRomCurve3:()=>Fl,CineonToneMapping:()=>Ld,CircleGeometry:()=>Dl,ClampToEdgeWrapping:()=>xn,Clock:()=>rd,Color:()=>Ie,ColorKeyframeTrack:()=>ga,ColorManagement:()=>dt,Compatibility:()=>Dx,CompressedArrayTexture:()=>Uh,CompressedCubeTexture:()=>Oh,CompressedTexture:()=>xi,CompressedTextureLoader:()=>Gh,ConeGeometry:()=>sa,ConstantAlphaFactor:()=>Vp,ConstantColorFactor:()=>zp,Controls:()=>ba,CubeCamera:()=>no,CubeDepthTexture:()=>na,CubeReflectionMapping:()=>yi,CubeRefractionMapping:()=>ns,CubeTexture:()=>er,CubeTextureLoader:()=>Vh,CubicBezierCurve:()=>ra,CubicBezierCurve3:()=>Bl,CubicInterpolant:()=>tc,CullFaceBack:()=>wd,CullFaceFront:()=>wp,CullFaceFrontBack:()=>Yg,CullFaceNone:()=>bp,Curve:()=>Jn,CurvePath:()=>Hr,CustomBlending:()=>Tp,CustomToneMapping:()=>Nd,CylinderGeometry:()=>tr,Cylindrical:()=>od,Data3DTexture:()=>Or,DataArrayTexture:()=>Ur,DataTexture:()=>kn,DataTextureLoader:()=>Hh,DataUtils:()=>Md,DecrementStencilOp:()=>ux,DecrementWrapStencilOp:()=>dx,DefaultLoadingManager:()=>fm,DepthFormat:()=>Li,DepthStencilFormat:()=>Fi,DepthTexture:()=>$i,DetachedBindMode:()=>qp,DirectionalLight:()=>lc,DirectionalLightHelper:()=>pd,DiscreteInterpolant:()=>nc,DodecahedronGeometry:()=>Nl,DoubleSide:()=>an,DstAlphaFactor:()=>Up,DstColorFactor:()=>Fp,DynamicCopyUsage:()=>Ax,DynamicDrawUsage:()=>Sx,DynamicReadUsage:()=>wx,EdgesGeometry:()=>Ul,EllipseCurve:()=>Vr,EqualCompare:()=>sm,EqualDepth:()=>xl,EqualStencilFunc:()=>gx,EquirectangularReflectionMapping:()=>oo,EquirectangularRefractionMapping:()=>ao,Euler:()=>gi,EventDispatcher:()=>$n,ExternalTexture:()=>ia,ExtrudeGeometry:()=>Xr,FileLoader:()=>_i,Float16BufferAttribute:()=>Ih,Float32BufferAttribute:()=>Ae,FloatType:()=>on,Fog:()=>Ml,FogExp2:()=>Sl,FramebufferTexture:()=>Nh,FrontSide:()=>Cs,Frustum:()=>Ki,FrustumArray:()=>ea,GLBufferAttribute:()=>id,GLSL1:()=>Cx,GLSL3:()=>Yd,GreaterCompare:()=>rm,GreaterDepth:()=>yl,GreaterEqualCompare:()=>Xd,GreaterEqualDepth:()=>_l,GreaterEqualStencilFunc:()=>vx,GreaterStencilFunc:()=>_x,GridHelper:()=>dd,Group:()=>Ii,HTMLTexture:()=>Fh,HalfFloatType:()=>Qn,HemisphereLight:()=>rc,HemisphereLightHelper:()=>hd,IcosahedronGeometry:()=>Vl,ImageBitmapLoader:()=>qh,ImageLoader:()=>rr,ImageUtils:()=>Nr,IncrementStencilOp:()=>cx,IncrementWrapStencilOp:()=>hx,InstancedBufferAttribute:()=>Zi,InstancedBufferGeometry:()=>to,InstancedInterleavedBuffer:()=>ts,InstancedMesh:()=>Al,Int16BufferAttribute:()=>Rh,Int32BufferAttribute:()=>Ch,Int8BufferAttribute:()=>Eh,IntType:()=>Mc,InterleavedBuffer:()=>Qs,InterleavedBufferAttribute:()=>yn,Interpolant:()=>Es,InterpolateBezier:()=>Sh,InterpolateDiscrete:()=>Zs,InterpolateLinear:()=>Lr,InterpolateSmooth:()=>cl,InterpolationSamplingMode:()=>Lx,InterpolationSamplingType:()=>Px,InvertStencilOp:()=>fx,KeepStencilOp:()=>ul,KeyframeTrack:()=>zn,LOD:()=>wl,LatheGeometry:()=>Hl,Layers:()=>Fr,LessCompare:()=>im,LessDepth:()=>gl,LessEqualCompare:()=>Wd,LessEqualDepth:()=>Pr,LessEqualStencilFunc:()=>xx,LessStencilFunc:()=>mx,Light:()=>Ui,LightProbe:()=>hc,LightShadow:()=>Qr,Line:()=>Ni,Line3:()=>Ma,LineBasicMaterial:()=>pn,LineCurve:()=>oa,LineCurve3:()=>nr,LineDashedMaterial:()=>ec,LineLoop:()=>Cl,LineSegments:()=>li,LinearFilter:()=>Ot,LinearInterpolant:()=>ma,LinearMipMapLinearFilter:()=>Qg,LinearMipMapNearestFilter:()=>jg,LinearMipmapLinearFilter:()=>jn,LinearMipmapNearestFilter:()=>Ta,LinearSRGBColorSpace:()=>Yo,LinearToneMapping:()=>Id,LinearTransfer:()=>Zo,Loader:()=>Sn,LoaderUtils:()=>va,LoadingManager:()=>_a,LoopOnce:()=>Yp,LoopPingPong:()=>Kp,LoopRepeat:()=>Zp,MOUSE:()=>As,Material:()=>en,MaterialBlending:()=>Kg,MaterialLoader:()=>dc,MathUtils:()=>Bi,Matrix2:()=>ad,Matrix3:()=>st,Matrix4:()=>qe,MaxEquation:()=>Ip,Mesh:()=>Ft,MeshBasicMaterial:()=>ai,MeshDepthMaterial:()=>fa,MeshDistanceMaterial:()=>pa,MeshLambertMaterial:()=>jl,MeshMatcapMaterial:()=>Ql,MeshNormalMaterial:()=>Jl,MeshPhongMaterial:()=>Kl,MeshPhysicalMaterial:()=>$r,MeshStandardMaterial:()=>ws,MeshToonMaterial:()=>$l,MinEquation:()=>Cp,MirroredRepeatWrapping:()=>Ys,MixOperation:()=>Wp,MultiplyBlending:()=>Ad,MultiplyOperation:()=>Ea,NearestFilter:()=>Dt,NearestMipMapLinearFilter:()=>Jg,NearestMipMapNearestFilter:()=>$g,NearestMipmapLinearFilter:()=>lo,NearestMipmapNearestFilter:()=>lr,NeutralToneMapping:()=>Od,NeverCompare:()=>nm,NeverDepth:()=>pl,NeverStencilFunc:()=>px,NoBlending:()=>or,NoColorSpace:()=>vi,NoNormalPacking:()=>sx,NoToneMapping:()=>Oi,NormalAnimationBlendMode:()=>iu,NormalBlending:()=>ro,NormalGAPacking:()=>ox,NormalRGPacking:()=>rx,NotEqualCompare:()=>om,NotEqualDepth:()=>vl,NotEqualStencilFunc:()=>yx,NumberKeyframeTrack:()=>Jr,Object3D:()=>At,ObjectLoader:()=>Xh,ObjectSpaceNormalMap:()=>em,OctahedronGeometry:()=>ua,OneFactor:()=>Lp,OneMinusConstantAlphaFactor:()=>Hp,OneMinusConstantColorFactor:()=>Gp,OneMinusDstAlphaFactor:()=>Op,OneMinusDstColorFactor:()=>Bp,OneMinusSrcAlphaFactor:()=>Cd,OneMinusSrcColorFactor:()=>Np,OrthographicCamera:()=>Ts,PCFShadowMap:()=>wa,PCFSoftShadowMap:()=>Ep,PMREMGenerator:()=>lu,Path:()=>Ji,PerspectiveCamera:()=>sn,Plane:()=>qn,PlaneGeometry:()=>qr,PlaneHelper:()=>_d,PointLight:()=>ac,PointLightHelper:()=>ud,Points:()=>Il,PointsMaterial:()=>ta,PolarGridHelper:()=>fd,PolyhedronGeometry:()=>bs,PositionalAudio:()=>$h,PropertyBinding:()=>Mt,PropertyMixer:()=>xc,QuadraticBezierCurve:()=>aa,QuadraticBezierCurve3:()=>ir,Quaternion:()=>Gt,QuaternionKeyframeTrack:()=>jr,QuaternionLinearInterpolant:()=>sc,R11_EAC_Format:()=>Nc,RED_GREEN_RGTC2_Format:()=>Da,RED_RGTC1_Format:()=>eu,REVISION:()=>vc,RG11_EAC_Format:()=>La,RGBADepthPacking:()=>tx,RGBAFormat:()=>_n,RGBAIntegerFormat:()=>Tc,RGBA_ASTC_10x10_Format:()=>Zc,RGBA_ASTC_10x5_Format:()=>Xc,RGBA_ASTC_10x6_Format:()=>qc,RGBA_ASTC_10x8_Format:()=>Yc,RGBA_ASTC_12x10_Format:()=>Kc,RGBA_ASTC_12x12_Format:()=>$c,RGBA_ASTC_4x4_Format:()=>Fc,RGBA_ASTC_5x4_Format:()=>Bc,RGBA_ASTC_5x5_Format:()=>kc,RGBA_ASTC_6x5_Format:()=>zc,RGBA_ASTC_6x6_Format:()=>Gc,RGBA_ASTC_8x5_Format:()=>Vc,RGBA_ASTC_8x6_Format:()=>Hc,RGBA_ASTC_8x8_Format:()=>Wc,RGBA_BPTC_Format:()=>Jc,RGBA_ETC2_EAC_Format:()=>Dc,RGBA_PVRTC_2BPPV1_Format:()=>Ic,RGBA_PVRTC_4BPPV1_Format:()=>Cc,RGBA_S3TC_DXT1_Format:()=>Ca,RGBA_S3TC_DXT3_Format:()=>Ia,RGBA_S3TC_DXT5_Format:()=>Pa,RGBDepthPacking:()=>nx,RGBFormat:()=>Vd,RGBIntegerFormat:()=>ex,RGB_BPTC_SIGNED_Format:()=>jc,RGB_BPTC_UNSIGNED_Format:()=>Qc,RGB_ETC1_Format:()=>Pc,RGB_ETC2_Format:()=>Lc,RGB_PVRTC_2BPPV1_Format:()=>Rc,RGB_PVRTC_4BPPV1_Format:()=>Ac,RGB_S3TC_DXT1_Format:()=>Ra,RGDepthPacking:()=>ix,RGFormat:()=>Is,RGIntegerFormat:()=>Ec,RawShaderMaterial:()=>da,Ray:()=>Di,Raycaster:()=>sd,RectAreaLight:()=>uc,RedFormat:()=>uo,RedIntegerFormat:()=>Aa,ReinhardToneMapping:()=>Pd,RenderObjectRefreshType:()=>Nx,RenderTarget:()=>Jo,RenderTarget3D:()=>ed,RepeatWrapping:()=>Kn,ReplaceStencilOp:()=>lx,ReverseSubtractEquation:()=>Rp,RingGeometry:()=>Wl,SIGNED_R11_EAC_Format:()=>Uc,SIGNED_RED_GREEN_RGTC2_Format:()=>nu,SIGNED_RED_RGTC1_Format:()=>tu,SIGNED_RG11_EAC_Format:()=>Oc,SRGBColorSpace:()=>nn,SRGBTransfer:()=>Ct,Scene:()=>Js,ShaderChunk:()=>at,ShaderLib:()=>Nn,ShaderMaterial:()=>vn,ShadowMaterial:()=>Zl,Shape:()=>ji,ShapeGeometry:()=>Yr,ShapePath:()=>Sd,ShapeUtils:()=>Zn,ShortType:()=>Bd,Skeleton:()=>Tl,SkeletonHelper:()=>cd,SkinnedMesh:()=>El,Source:()=>Mh,Sphere:()=>Ht,SphereGeometry:()=>ha,Spherical:()=>io,SphericalHarmonics3:()=>ya,SplineCurve:()=>la,SpotLight:()=>oc,SpotLightHelper:()=>ld,Sprite:()=>bl,SpriteMaterial:()=>jo,SrcAlphaFactor:()=>Rd,SrcAlphaSaturateFactor:()=>kp,SrcColorFactor:()=>Dp,StaticCopyUsage:()=>Tx,StaticDrawUsage:()=>su,StaticReadUsage:()=>bx,StereoCamera:()=>Zh,StreamCopyUsage:()=>Rx,StreamDrawUsage:()=>Mx,StreamReadUsage:()=>Ex,StringKeyframeTrack:()=>es,SubtractEquation:()=>Ap,SubtractiveBlending:()=>Td,TOUCH:()=>Rs,TangentSpaceNormalMap:()=>is,TetrahedronGeometry:()=>Xl,Texture:()=>$t,TextureLoader:()=>Wh,TextureSource:()=>Ln,TextureUtils:()=>bd,Timer:()=>mc,TimestampQuery:()=>Ix,TorusGeometry:()=>ql,TorusKnotGeometry:()=>Yl,Triangle:()=>js,TriangleFanDrawMode:()=>jp,TriangleStripDrawMode:()=>Jp,TrianglesDrawMode:()=>$p,TubeGeometry:()=>Zr,UVMapping:()=>Sc,Uint16BufferAttribute:()=>kr,Uint32BufferAttribute:()=>zr,Uint8BufferAttribute:()=>Th,Uint8ClampedBufferAttribute:()=>Ah,Uniform:()=>td,UniformsGroup:()=>nd,UniformsLib:()=>Ee,UniformsUtils:()=>ur,UnsignedByteType:()=>Gn,UnsignedInt101111Type:()=>zd,UnsignedInt248Type:()=>cr,UnsignedInt5999Type:()=>kd,UnsignedIntType:()=>ui,UnsignedShort4444Type:()=>bc,UnsignedShort5551Type:()=>wc,UnsignedShortType:()=>co,VSMShadowMap:()=>so,Vector2:()=>ae,Vector3:()=>N,Vector4:()=>rt,VectorKeyframeTrack:()=>xa,VideoFrameTexture:()=>Dh,VideoTexture:()=>Pl,WebGL3DRenderTarget:()=>wh,WebGLArrayRenderTarget:()=>bh,WebGLCoordinateSystem:()=>Yn,WebGLCubeRenderTarget:()=>Ua,WebGLRenderTarget:()=>fn,WebGLRenderer:()=>Am,WebGLUtils:()=>C_,WebGPUCoordinateSystem:()=>Ks,WebXRController:()=>Br,WireframeGeometry:()=>Kr,WrapAroundEnding:()=>qo,ZeroCurvatureEnding:()=>Xs,ZeroFactor:()=>Pp,ZeroSlopeEnding:()=>qs,ZeroStencilOp:()=>ax,createCanvasElement:()=>am,error:()=>ze,getConsoleFunction:()=>Bx,log:()=>$o,setConsoleFunction:()=>Fx,warn:()=>Ce,warnOnce:()=>rn});var vc="188",As={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Rs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},bp=0,wd=1,wp=2,Yg=3,Zg=0,wa=1,Ep=2,so=3,Cs=0,mn=1,an=2,or=0,ro=1,Ed=2,Td=3,Ad=4,Tp=5,Kg=6,ar=100,Ap=101,Rp=102,Cp=103,Ip=104,Pp=200,Lp=201,Dp=202,Np=203,Rd=204,Cd=205,Up=206,Op=207,Fp=208,Bp=209,kp=210,zp=211,Gp=212,Vp=213,Hp=214,pl=0,ml=1,gl=2,Pr=3,xl=4,_l=5,yl=6,vl=7,Ea=0,Wp=1,Xp=2,Oi=0,Id=1,Pd=2,Ld=3,Dd=4,Nd=5,Ud=6,Od=7,vh="attached",qp="detached",Sc=300,yi=301,ns=302,oo=303,ao=304,Kn=1e3,xn=1001,Ys=1002,Dt=1003,lr=1004,$g=1004,lo=1005,Jg=1005,Ot=1006,Ta=1007,jg=1007,jn=1008,Qg=1008,Gn=1009,Fd=1010,Bd=1011,co=1012,Mc=1013,ui=1014,on=1015,Qn=1016,bc=1017,wc=1018,cr=1020,kd=35902,zd=35899,Gd=1021,Vd=1022,_n=1023,Li=1026,Fi=1027,uo=1028,Aa=1029,Is=1030,Ec=1031,ex=1032,Tc=1033,Ra=33776,Ca=33777,Ia=33778,Pa=33779,Ac=35840,Rc=35841,Cc=35842,Ic=35843,Pc=36196,Lc=37492,Dc=37496,Nc=37488,Uc=37489,La=37490,Oc=37491,Fc=37808,Bc=37809,kc=37810,zc=37811,Gc=37812,Vc=37813,Hc=37814,Wc=37815,Xc=37816,qc=37817,Yc=37818,Zc=37819,Kc=37820,$c=37821,Jc=36492,jc=36494,Qc=36495,eu=36283,tu=36284,Da=36285,nu=36286,Yp=2200,Zp=2201,Kp=2202,Zs=2300,Lr=2301,cl=2302,Sh=2303,Xs=2400,qs=2401,qo=2402,iu=2500,Hd=2501,$p=0,Jp=1,jp=2,Qp=3200,tx=3201,nx=3202,ix=3203,is=0,em=1,vi="",nn="srgb",Yo="srgb-linear",Zo="linear",Ct="srgb",sx="",rx="rg",ox="ga",ax=0,ul=7680,lx=7681,cx=7682,ux=7683,hx=34055,dx=34056,fx=5386,px=512,mx=513,gx=514,xx=515,_x=516,yx=517,vx=518,tm=519,nm=512,im=513,sm=514,Wd=515,rm=516,om=517,Xd=518,qd=519,su=35044,Sx=35048,Mx=35040,bx=35045,wx=35049,Ex=35041,Tx=35046,Ax=35050,Rx=35042,Cx="100",Yd="300 es",Yn=2e3,Ks=2001,Ix={COMPUTE:"compute",RENDER:"render"},Px={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},Lx={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},Dx={TEXTURE_COMPARE:"depthTextureCompare"},Nx={NONE:0,SHARED:1,FULL:2};function Ny(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function R0(s,e){let t=s.length;for(s.push(e);t>0;){let n=t-1>>1;if(s[n]<=e)break;s[t]=s[n],t=n}s[t]=e}function C0(s){let e=s[0],t=s.pop(),n=s.length;if(n===0)return e;let i=0,r;for(;(r=2*i+1)<n&&(r+1<n&&s[r+1]<s[r]&&r++,!(s[r]>=t));)s[i]=s[r],i=r;return s[i]=t,e}var Ux={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ux.Float16Array=Float16Array);function Ho(s,e){return new Ux[s](e)}function Ox(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ko(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function am(){let s=Ko("canvas");return s.style.display="block",s}var I0={},$s=null;function Fx(s){$s=s}function Bx(){return $s}function $o(...s){let e="THREE."+s.shift();$s?$s("log",e,...s):console.log(e,...s)}function kx(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ce(...s){s=kx(s);let e="THREE."+s.shift();if($s)$s("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function ze(...s){s=kx(s);let e="THREE."+s.shift();if($s)$s("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function rn(...s){let e=s.join(" ");e in I0||(I0[e]=!0,Ce(...s))}function zx(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Gx={[pl]:pl,[gl]:yl,[xl]:xl,[Pr]:_l,[ml]:ml,[yl]:gl,[vl]:vl,[_l]:Pr},$n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],P0=1234567,Ir=Math.PI/180,Dr=180/Math.PI;function Si(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[s&255]+Cn[s>>8&255]+Cn[s>>16&255]+Cn[s>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function Qe(s,e,t){return Math.max(e,Math.min(t,s))}function lm(s,e){return(s%e+e)%e}function Uy(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Oy(s,e,t){return s!==e?(t-s)/(e-s):0}function hl(s,e,t){return(1-t)*s+t*e}function Fy(s,e,t,n){return hl(s,e,1-Math.exp(-t*n))}function By(s,e=1){return e-Math.abs(lm(s,e*2)-e)}function ky(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function zy(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Gy(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Vy(s,e){return s+Math.random()*(e-s)}function Hy(s){return s*(.5-Math.random())}function Wy(s){s!==void 0&&(P0=s);let e=P0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Xy(s){return s*Ir}function qy(s){return s*Dr}function Yy(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Zy(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function ru(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Ky(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),m=r((n-e)/2),f=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*f,l*m,a*c);break;case"YXY":s.set(l*m,a*h,l*f,a*c);break;case"ZYZ":s.set(l*f,l*m,a*h,a*c);break;default:Ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Zd(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cm(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Zd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function um(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Zd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Bi={DEG2RAD:Ir,RAD2DEG:Dr,generateUUID:Si,clamp:Qe,euclideanModulo:lm,mapLinear:Uy,inverseLerp:Oy,lerp:hl,damp:Fy,pingpong:By,smoothstep:ky,smootherstep:zy,randInt:Gy,randFloat:Vy,randFloatSpread:Hy,seededRandom:Wy,degToRad:Xy,radToDeg:qy,isPowerOfTwo:Yy,ceilPowerOfTwo:Zy,floorPowerOfTwo:ru,setQuaternionFromProperEuler:Ky,normalize:um,denormalize:cm},ae=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],m=r[o+1],f=r[o+2],_=r[o+3];if(u!==_||l!==d||c!==m||h!==f){let p=l*d+c*m+h*f+u*_;p<0&&(d=-d,m=-m,f=-f,_=-_,p=-p);let g=1-a;if(p<.9995){let v=Math.acos(p),b=Math.sin(v);g=Math.sin(g*v)/b,a=Math.sin(a*v)/b,l=l*g+d*a,c=c*g+m*a,h=h*g+f*a,u=u*g+_*a}else{l=l*g+d*a,c=c*g+m*a,h=h*g+f*a,u=u*g+_*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],m=r[o+2],f=r[o+3];return e[t]=a*f+h*u+l*m-c*d,e[t+1]=l*f+h*d+c*u-a*m,e[t+2]=c*f+h*m+a*d-l*u,e[t+3]=h*f-a*u-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),m=l(i/2),f=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*m*f,this._y=c*m*u-d*h*f,this._z=c*h*f+d*m*u,this._w=c*h*u-d*m*f;break;case"YXZ":this._x=d*h*u+c*m*f,this._y=c*m*u-d*h*f,this._z=c*h*f-d*m*u,this._w=c*h*u+d*m*f;break;case"ZXY":this._x=d*h*u-c*m*f,this._y=c*m*u+d*h*f,this._z=c*h*f+d*m*u,this._w=c*h*u-d*m*f;break;case"ZYX":this._x=d*h*u-c*m*f,this._y=c*m*u+d*h*f,this._z=c*h*f-d*m*u,this._w=c*h*u+d*m*f;break;case"YZX":this._x=d*h*u+c*m*f,this._y=c*m*u+d*h*f,this._z=c*h*f-d*m*u,this._w=c*h*u-d*m*f;break;case"XZY":this._x=d*h*u-c*m*f,this._y=c*m*u-d*h*f,this._z=c*h*f+d*m*u,this._w=c*h*u+d*m*f;break;default:Ce("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-i)*m}else if(n>a&&n>u){let m=2*Math.sqrt(1+n-a-u);this._w=(h-l)/m,this._x=.25*m,this._y=(i+o)/m,this._z=(r+c)/m}else if(a>u){let m=2*Math.sqrt(1+a-n-u);this._w=(r-c)/m,this._x=(i+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-n-a);this._w=(o-i)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(L0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(L0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Af.copy(this).projectOnVector(e),this.sub(Af)}reflect(e){return this.sub(Af.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Af=new N,L0=new Gt,st=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],m=n[5],f=n[8],_=i[0],p=i[3],g=i[6],v=i[1],b=i[4],S=i[7],A=i[2],T=i[5],M=i[8];return r[0]=o*_+a*v+l*A,r[3]=o*p+a*b+l*T,r[6]=o*g+a*S+l*M,r[1]=c*_+h*v+u*A,r[4]=c*p+h*b+u*T,r[7]=c*g+h*S+u*M,r[2]=d*_+m*v+f*A,r[5]=d*p+m*b+f*T,r[8]=d*g+m*S+f*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,m=c*r-o*l,f=t*u+n*d+i*m;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/f;return e[0]=u*_,e[1]=(i*c-h*n)*_,e[2]=(a*n-i*o)*_,e[3]=d*_,e[4]=(h*t-i*l)*_,e[5]=(i*r-a*t)*_,e[6]=m*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return rn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rf.makeScale(e,t)),this}rotate(e){return rn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rf.makeRotation(-e)),this}translate(e,t){return rn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Rf=new st,D0=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),N0=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $y(){let s={enabled:!0,workingColorSpace:Yo,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ct&&(i.r=Ms(i.r),i.g=Ms(i.g),i.b=Ms(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ct&&(i.r=Xo(i.r),i.g=Xo(i.g),i.b=Xo(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===vi?Zo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Yo]:{primaries:e,whitePoint:n,transfer:Zo,toXYZ:D0,fromXYZ:N0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:n,transfer:Ct,toXYZ:D0,fromXYZ:N0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),s}var dt=$y();function Ms(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Xo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var bo,Nr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{bo===void 0&&(bo=Ko("canvas")),bo.width=e.width,bo.height=e.height;let i=bo.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=bo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ko("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ms(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ms(t[n]/255)*255):t[n]=Ms(t[n]);return{data:t,width:e.width,height:e.height}}else return Ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jy=0,Ln=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jy++}),this.uuid=Si(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Cf(i[o].image)):r.push(Cf(i[o]))}else r=Cf(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Cf(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Nr.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ce("Texture: Unable to serialize Texture."),{})}var Mh=class extends Ln{constructor(e=null){rn('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(e),this.isSource=!0}},jy=0,If=new N,$t=class s extends $n{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=xn,i=xn,r=Ot,o=jn,a=_n,l=Gn,c=s.DEFAULT_ANISOTROPY,h=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jy++}),this.uuid=Si(),this.name="",this.source=new Ln(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(If).x}get height(){return this.source.getSize(If).y}get depth(){return this.source.getSize(If).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ce(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ce(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kn:e.x=e.x-Math.floor(e.x);break;case xn:e.x=e.x<0?0:1;break;case Ys:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kn:e.y=e.y-Math.floor(e.y);break;case xn:e.y=e.y<0?0:1;break;case Ys:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=Sc;$t.DEFAULT_ANISOTROPY=1;var rt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Qe(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],m=l[5],f=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(f-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(f+p)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,S=(m+1)/2,A=(g+1)/2,T=(h+d)/4,M=(u+_)/4,w=(f+p)/4;return b>S&&b>A?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=T/n,r=M/n):S>A?S<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(S),n=T/i,r=w/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=M/r,i=w/r),this.set(n,i,r,t),this}let v=Math.sqrt((p-f)*(p-f)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-f)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+m+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jo=class extends $n{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ot,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new $t({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ot,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ln(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends Jo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ur=class extends $t{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},bh=class extends fn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Ur(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Or=class extends $t{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},wh=class extends fn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Or(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},qe=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,o,a,l,c,h,u,d,m,f,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,d,m,f,_,p)}set(e,t,n,i,r,o,a,l,c,h,u,d,m,f,_,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=m,g[7]=f,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/wo.setFromMatrixColumn(e,0).length(),r=1/wo.setFromMatrixColumn(e,1).length(),o=1/wo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,m=o*u,f=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=m+f*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=f+m*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,m=l*u,f=c*h,_=c*u;t[0]=d+_*a,t[4]=f*a-m,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=m*a-f,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,m=l*u,f=c*h,_=c*u;t[0]=d-_*a,t[4]=-o*u,t[8]=f+m*a,t[1]=m+f*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,m=o*u,f=a*h,_=a*u;t[0]=l*h,t[4]=f*c-m,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=m*c-f,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,m=o*c,f=a*l,_=a*c;t[0]=l*h,t[4]=_-d*u,t[8]=f*u+m,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=m*u+f,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*l,m=o*c,f=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=o*h,t[9]=m*u-f,t[2]=f*u-m,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qy,e,ev)}lookAt(e,t,n){let i=this.elements;return ri.subVectors(e,t),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),zs.crossVectors(n,ri),zs.lengthSq()===0&&(Math.abs(n.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),zs.crossVectors(n,ri)),zs.normalize(),Tu.crossVectors(ri,zs),i[0]=zs.x,i[4]=Tu.x,i[8]=ri.x,i[1]=zs.y,i[5]=Tu.y,i[9]=ri.y,i[2]=zs.z,i[6]=Tu.z,i[10]=ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],m=n[13],f=n[2],_=n[6],p=n[10],g=n[14],v=n[3],b=n[7],S=n[11],A=n[15],T=i[0],M=i[4],w=i[8],D=i[12],C=i[1],B=i[5],F=i[9],k=i[13],X=i[2],$=i[6],te=i[10],J=i[14],le=i[3],ne=i[7],oe=i[11],Me=i[15];return r[0]=o*T+a*C+l*X+c*le,r[4]=o*M+a*B+l*$+c*ne,r[8]=o*w+a*F+l*te+c*oe,r[12]=o*D+a*k+l*J+c*Me,r[1]=h*T+u*C+d*X+m*le,r[5]=h*M+u*B+d*$+m*ne,r[9]=h*w+u*F+d*te+m*oe,r[13]=h*D+u*k+d*J+m*Me,r[2]=f*T+_*C+p*X+g*le,r[6]=f*M+_*B+p*$+g*ne,r[10]=f*w+_*F+p*te+g*oe,r[14]=f*D+_*k+p*J+g*Me,r[3]=v*T+b*C+S*X+A*le,r[7]=v*M+b*B+S*$+A*ne,r[11]=v*w+b*F+S*te+A*oe,r[15]=v*D+b*k+S*J+A*Me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],m=e[14],f=e[3],_=e[7],p=e[11],g=e[15],v=l*m-c*d,b=a*m-c*u,S=a*d-l*u,A=o*m-c*h,T=o*d-l*h,M=o*u-a*h;return t*(_*v-p*b+g*S)-n*(f*v-p*A+g*T)+i*(f*b-_*A+g*M)-r*(f*S-_*T+p*M)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],m=e[11],f=e[12],_=e[13],p=e[14],g=e[15],v=t*a-n*o,b=t*l-i*o,S=t*c-r*o,A=n*l-i*a,T=n*c-r*a,M=i*c-r*l,w=h*_-u*f,D=h*p-d*f,C=h*g-m*f,B=u*p-d*_,F=u*g-m*_,k=d*g-m*p,X=v*k-b*F+S*B+A*C-T*D+M*w;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/X;return e[0]=(a*k-l*F+c*B)*$,e[1]=(i*F-n*k-r*B)*$,e[2]=(_*M-p*T+g*A)*$,e[3]=(d*T-u*M-m*A)*$,e[4]=(l*C-o*k-c*D)*$,e[5]=(t*k-i*C+r*D)*$,e[6]=(p*S-f*M-g*b)*$,e[7]=(h*M-d*S+m*b)*$,e[8]=(o*F-a*C+c*w)*$,e[9]=(n*C-t*F-r*w)*$,e[10]=(f*T-_*S+g*v)*$,e[11]=(u*S-h*T-m*v)*$,e[12]=(a*D-o*B-l*w)*$,e[13]=(t*B-n*D+i*w)*$,e[14]=(_*b-f*A-p*v)*$,e[15]=(h*A-u*b+d*v)*$,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,m=r*h,f=r*u,_=o*h,p=o*u,g=a*u,v=l*c,b=l*h,S=l*u,A=n.x,T=n.y,M=n.z;return i[0]=(1-(_+g))*A,i[1]=(m+S)*A,i[2]=(f-b)*A,i[3]=0,i[4]=(m-S)*T,i[5]=(1-(d+g))*T,i[6]=(p+v)*T,i[7]=0,i[8]=(f+b)*M,i[9]=(p-v)*M,i[10]=(1-(d+_))*M,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=wo.set(i[0],i[1],i[2]).length(),a=wo.set(i[4],i[5],i[6]).length(),l=wo.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Ei.copy(this);let c=1/o,h=1/a,u=1/l;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=h,Ei.elements[5]*=h,Ei.elements[6]*=h,Ei.elements[8]*=u,Ei.elements[9]*=u,Ei.elements[10]*=u,t.setFromRotationMatrix(Ei),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,r,o,a=Yn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),m=(n+i)/(n-i),f,_;if(l)f=r/(o-r),_=o*r/(o-r);else if(a===Yn)f=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Ks)f=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Yn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),m=-(n+i)/(n-i),f,_;if(l)f=1/(o-r),_=o/(o-r);else if(a===Yn)f=-2/(o-r),_=-(o+r)/(o-r);else if(a===Ks)f=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},wo=new N,Ei=new qe,Qy=new N(0,0,0),ev=new N(1,1,1),zs=new N,Tu=new N,ri=new N,U0=new qe,O0=new Gt,gi=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],m=i[10];switch(t){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return U0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(U0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return O0.setFromEuler(this),this.setFromQuaternion(O0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},tv=0,F0=new N,Eo=new Gt,ms=new qe,Au=new N,$a=new N,nv=new N,iv=new Gt,B0=new N(1,0,0),k0=new N(0,1,0),z0=new N(0,0,1),G0={type:"added"},sv={type:"removed"},To={type:"childadded",child:null},Pf={type:"childremoved",child:null},Lf=!0,Df=!0,At=class s extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tv++}),this.uuid=Si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new N,t=new gi,n=new Gt,i=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new qe},normalMatrix:{value:new st}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=Lf,this.matrixWorldAutoUpdate=Df,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Eo.setFromAxisAngle(e,t),this.quaternion.multiply(Eo),this}rotateOnWorldAxis(e,t){return Eo.setFromAxisAngle(e,t),this.quaternion.premultiply(Eo),this}rotateX(e){return this.rotateOnAxis(B0,e)}rotateY(e){return this.rotateOnAxis(k0,e)}rotateZ(e){return this.rotateOnAxis(z0,e)}translateOnAxis(e,t){return F0.copy(e).applyQuaternion(this.quaternion),this.position.add(F0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(B0,e)}translateY(e){return this.translateOnAxis(k0,e)}translateZ(e){return this.translateOnAxis(z0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ms.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Au.copy(e):Au.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),$a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ms.lookAt($a,Au,this.up):ms.lookAt(Au,$a,this.up),this.quaternion.setFromRotationMatrix(ms),i&&(ms.extractRotation(i.matrixWorld),Eo.setFromRotationMatrix(ms),this.quaternion.premultiply(Eo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(G0),To.child=e,this.dispatchEvent(To),To.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sv),Pf.child=e,this.dispatchEvent(Pf),Pf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ms.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ms.multiply(e.parent.matrixWorld)),e.applyMatrix4(ms),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(G0),To.child=e,this.dispatchEvent(To),To.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($a,e,nv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($a,iv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),m=o(e.animations),f=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),f.length>0&&(n.nodes=f)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Lf}static set DEFAULT_MATRIX_AUTO_UPDATE(e){rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Lf=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Df}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Df=e}};At.DEFAULT_UP=new N(0,1,0);var Ii=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},rv={type:"move"},Br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,f=.005;c.inputState.pinching&&d>m+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rv)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ii;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Vx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},yr={h:0,s:0,l:0};function Nf(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=dt.workingColorSpace){if(e=lm(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Nf(o,r,e+1/3),this.g=Nf(o,r,e),this.b=Nf(o,r,e-1/3)}return dt.colorSpaceToWorking(this,i),this}setStyle(e,t=nn){function n(r){r!==void 0&&parseFloat(r)<1&&Ce("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ce("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ce("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let n=Vx[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ce("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}copyLinearToSRGB(e){return this.r=Xo(e.r),this.g=Xo(e.g),this.b=Xo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return dt.workingToColorSpace(In.copy(this),e),Math.round(Qe(In.r*255,0,255))*65536+Math.round(Qe(In.g*255,0,255))*256+Math.round(Qe(In.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(In.copy(this),t);let n=In.r,i=In.g,r=In.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=nn){dt.workingToColorSpace(In.copy(this),e);let t=In.r,n=In.g,i=In.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ti),this.setHSL(Ti.h+e,Ti.s+t,Ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ti),e.getHSL(yr),Ti.s===0&&(Ti.h=yr.h),yr.s===0&&(yr.h=Ti.h);let n=hl(Ti.h,yr.h,t),i=hl(Ti.s,yr.s,t),r=hl(Ti.l,yr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new Ie;Ie.NAMES=Vx;var Sl=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ie(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ml=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ie(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Js=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ai=new N,gs=new N,Uf=new N,xs=new N,Ao=new N,Ro=new N,V0=new N,Of=new N,Ff=new N,Bf=new N,kf=new rt,zf=new rt,Gf=new rt,js=class s{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ai.subVectors(e,t),i.cross(Ai);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Ai.subVectors(i,t),gs.subVectors(n,t),Uf.subVectors(e,t);let o=Ai.dot(Ai),a=Ai.dot(gs),l=Ai.dot(Uf),c=gs.dot(gs),h=gs.dot(Uf),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,m=(c*l-a*h)*d,f=(o*h-a*l)*d;return r.set(1-m-f,f,m)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,xs)===null?!1:xs.x>=0&&xs.y>=0&&xs.x+xs.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,xs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xs.x),l.addScaledVector(o,xs.y),l.addScaledVector(a,xs.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return kf.setScalar(0),zf.setScalar(0),Gf.setScalar(0),kf.fromBufferAttribute(e,t),zf.fromBufferAttribute(e,n),Gf.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(kf,r.x),o.addScaledVector(zf,r.y),o.addScaledVector(Gf,r.z),o}static isFrontFacing(e,t,n,i){return Ai.subVectors(n,t),gs.subVectors(e,t),Ai.cross(gs).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ai.subVectors(this.c,this.b),gs.subVectors(this.a,this.b),Ai.cross(gs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Ao.subVectors(i,n),Ro.subVectors(r,n),Of.subVectors(e,n);let l=Ao.dot(Of),c=Ro.dot(Of);if(l<=0&&c<=0)return t.copy(n);Ff.subVectors(e,i);let h=Ao.dot(Ff),u=Ro.dot(Ff);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Ao,o);Bf.subVectors(e,r);let m=Ao.dot(Bf),f=Ro.dot(Bf);if(f>=0&&m<=f)return t.copy(r);let _=m*c-l*f;if(_<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(n).addScaledVector(Ro,a);let p=h*f-m*u;if(p<=0&&u-h>=0&&m-f>=0)return V0.subVectors(r,i),a=(u-h)/(u-h+(m-f)),t.copy(i).addScaledVector(V0,a);let g=1/(p+_+d);return o=_*g,a=d*g,t.copy(n).addScaledVector(Ao,o).addScaledVector(Ro,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vt=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ri):Ri.fromBufferAttribute(r,o),Ri.applyMatrix4(e.matrixWorld),this.expandByPoint(Ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ru.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ru.copy(n.boundingBox)),Ru.applyMatrix4(e.matrixWorld),this.union(Ru)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ri),Ri.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ja),Cu.subVectors(this.max,Ja),Co.subVectors(e.a,Ja),Io.subVectors(e.b,Ja),Po.subVectors(e.c,Ja),!Vf(ov,Co,Io,Po,Cu)))return!1;Gs.subVectors(Io,Co),Vs.subVectors(Po,Io),vr.subVectors(Co,Po);let t=[0,-Gs.z,Gs.y,0,-Vs.z,Vs.y,0,-vr.z,vr.y,Gs.z,0,-Gs.x,Vs.z,0,-Vs.x,vr.z,0,-vr.x,-Gs.y,Gs.x,0,-Vs.y,Vs.x,0,-vr.y,vr.x,0];return Vf(t,Co,Io,Po,Cu)?(Iu.crossVectors(Gs,Vs),t=[Iu.x,Iu.y,Iu.z],Vf(t,Co,Io,Po,Cu)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_s[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_s[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_s[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_s[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_s[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_s[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_s[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_s[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_s),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_s=[new N,new N,new N,new N,new N,new N,new N,new N],Ri=new N,Ru=new Vt,Co=new N,Io=new N,Po=new N,Gs=new N,Vs=new N,vr=new N,Ja=new N,Cu=new N,Iu=new N,Sr=new N,ov=[1,0,0,0,1,0,0,0,1];function Vf(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Sr.fromArray(s,r);let a=i.x*Math.abs(Sr.x)+i.y*Math.abs(Sr.y)+i.z*Math.abs(Sr.z),l=e.dot(Sr),c=t.dot(Sr),h=n.dot(Sr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Qt=new N,Pu=new ae,av=0,ot=class extends $n{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:av++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=su,this.updateRanges=[],this.gpuType=on,this.version=0,this._normalizationScale=e!==void 0?Zd(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Pu.fromBufferAttribute(this,t),Pu.applyMatrix3(e),this.setXY(t,Pu.x,Pu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):cm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):um(e,this.array)}},Eh=class extends ot{constructor(e,t,n){super(new Int8Array(e),t,n)}},Th=class extends ot{constructor(e,t,n){super(new Uint8Array(e),t,n)}},Ah=class extends ot{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},Rh=class extends ot{constructor(e,t,n){super(new Int16Array(e),t,n)}},kr=class extends ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ch=class extends ot{constructor(e,t,n){super(new Int32Array(e),t,n)}},zr=class extends ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ih=class extends ot{constructor(e,t,n){typeof Float16Array<"u"?super(new Float16Array(e),t,n):(rn("Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array."),super(new Float32Array(e),t,n)),this.isFloat16BufferAttribute=!0}},Ae=class extends ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},lv=new Vt,ja=new N,Hf=new N,Ht=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):lv.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ja.subVectors(e,this.center);let t=ja.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ja,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ja.copy(e.center).add(Hf)),this.expandByPoint(ja.copy(e.center).sub(Hf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cv=0,mi=new qe,Wf=new At,Lo=new N,oi=new Vt,Qa=new Vt,Wi=new N,Lu=new N,Du=new N,et=class s extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cv++}),this.uuid=Si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ny(e)?zr:kr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mi.makeRotationFromQuaternion(e),this.applyMatrix4(mi),this}rotateX(e){return mi.makeRotationX(e),this.applyMatrix4(mi),this}rotateY(e){return mi.makeRotationY(e),this.applyMatrix4(mi),this}rotateZ(e){return mi.makeRotationZ(e),this.applyMatrix4(mi),this}translate(e,t,n){return mi.makeTranslation(e,t,n),this.applyMatrix4(mi),this}scale(e,t,n){return mi.makeScale(e,t,n),this.applyMatrix4(mi),this}lookAt(e){return Wf.lookAt(e),Wf.updateMatrix(),this.applyMatrix4(Wf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lo).negate(),this.translate(Lo.x,Lo.y,Lo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ae(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];oi.setFromBufferAttribute(r),this.morphTargetsRelative?(Lu.addVectors(this.boundingBox.min,oi.min),Du.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(Lu),this.boundingBox.expandByPoint(Du)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ht);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(oi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Qa.setFromBufferAttribute(a),this.morphTargetsRelative?(Lu.addVectors(oi.min,Qa.min),Du.addVectors(oi.max,Qa.max),oi.expandByPoint(Lu),oi.expandByPoint(Du)):(oi.expandByPoint(Qa.min),oi.expandByPoint(Qa.max))}oi.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Wi.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Wi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Wi.fromBufferAttribute(a,c),l&&(Lo.fromBufferAttribute(e,c),Wi.add(Lo)),i=Math.max(i,n.distanceToSquared(Wi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ot(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new N,l[D]=new N;let h=new N,u=new N,d=new N,m=new ae,f=new ae,_=new ae,p=new N,g=new N;function v(D,C,B){c[D]=c[C]=c[B]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,B),m.fromBufferAttribute(r,D),f.fromBufferAttribute(r,C),_.fromBufferAttribute(r,B),u.sub(h),d.sub(h),f.sub(m),_.sub(m);let F=1/(f.x*_.y-_.x*f.y);isFinite(F)&&(p.copy(u).multiplyScalar(_.y).addScaledVector(d,-f.y).multiplyScalar(F),g.copy(d).multiplyScalar(f.x).addScaledVector(u,-_.x).multiplyScalar(F),a[D].add(p),a[C].add(p),a[B].add(p),l[D].add(g),l[C].add(g),l[B].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let D=0,C=b.length;D<C;++D){let B=b[D],F=B.start,k=B.count;for(let X=F,$=Math.min(e.count,F+k);X<$;X+=3)v(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let S=new N,A=new N,T=new N,M=new N;function w(D){T.fromBufferAttribute(i,D),M.copy(T);let C=a[D];S.copy(C),S.sub(T.multiplyScalar(T.dot(C))).normalize(),S.lengthSq()===0&&(Math.abs(M.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(M,S).normalize()),A.crossVectors(M,C);let F=A.dot(l[D])<0?-1:1;o.setXYZW(D,S.x,S.y,S.z,F)}for(let D=0,C=n.count;D<C;++D)c[D]&&w(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let i=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let d=0,m=e.count;d<m;d+=3){let f=e.getX(d+0),_=e.getX(d+1),p=e.getX(d+2);i.fromBufferAttribute(t,f),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,f),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=t.count;d<m;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wi.fromBufferAttribute(e,t),Wi.normalize(),e.setXYZ(t,Wi.x,Wi.y,Wi.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),m=0,f=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?m=l[_]*a.data.stride+a.offset:m=l[_]*h;for(let g=0;g<h;g++)d[f++]=c[m++]}return new ot(d,h,u)}if(this.index===null)return Ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],m=e(d,n);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let m=c[u];h.push(m.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=su,this.updateRanges=[],this.version=0,this.uuid=Si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=H0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=H0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function H0(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Si()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Bn=new N,yn=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Zd(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix4(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyNormalMatrix(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.transformDirection(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){$o("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){$o("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):cm(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):um(e,this.data.array)}},Xf=new N,uv=new N,hv=new st,qn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Xf.subVectors(n,t).cross(uv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Xf),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hv.getNormalMatrix(e),i=this.coplanarPoint(Xf).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},dv=0,en=class extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dv++}),this.uuid=Si(),this.name="",this.type="Material",this.blending=ro,this.side=Cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rd,this.blendDst=Cd,this.blendEquation=ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ul,this.stencilZFail=ul,this.stencilZPass=ul,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ce(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ce(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ie().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new qn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},jo=class extends en{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Do,el=new N,No=new N,Uo=new N,Oo=new ae,tl=new ae,Hx=new qe,Nu=new N,nl=new N,Uu=new N,W0=new ae,qf=new ae,X0=new ae,bl=class extends At{constructor(e=new jo){if(super(),this.isSprite=!0,this.type="Sprite",Do===void 0){Do=new et;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Qs(t,5);Do.setIndex([0,1,2,0,2,3]),Do.setAttribute("position",new yn(n,3,0,!1)),Do.setAttribute("uv",new yn(n,2,3,!1))}this.geometry=Do,this.material=e,this.center=new ae(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),No.setFromMatrixScale(this.matrixWorld),Hx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Uo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&No.multiplyScalar(-Uo.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Ou(Nu.set(-.5,-.5,0),Uo,o,No,i,r),Ou(nl.set(.5,-.5,0),Uo,o,No,i,r),Ou(Uu.set(.5,.5,0),Uo,o,No,i,r),W0.set(0,0),qf.set(1,0),X0.set(1,1);let a=e.ray.intersectTriangle(Nu,nl,Uu,!1,el);if(a===null&&(Ou(nl.set(-.5,.5,0),Uo,o,No,i,r),qf.set(0,1),a=e.ray.intersectTriangle(Nu,Uu,nl,!1,el),a===null))return;let l=e.ray.origin.distanceTo(el);l<e.near||l>e.far||t.push({distance:l,point:el.clone(),uv:js.getInterpolation(el,Nu,nl,Uu,W0,qf,X0,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Ou(s,e,t,n,i,r){Oo.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(tl.x=r*Oo.x-i*Oo.y,tl.y=i*Oo.x+r*Oo.y):tl.copy(Oo),s.copy(e),s.x+=tl.x,s.y+=tl.y,s.applyMatrix4(Hx)}var Fu=new N,q0=new N,wl=class extends At{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,i=t.length;n<i;n++){let r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this.transition=e.transition,this}addLevel(e,t=0,n=0){t=Math.abs(t);let i=this.levels,r;for(r=0;r<i.length&&!(t<i[r].distance);r++);return i.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let r=t[n].distance;if(t[n].object.visible&&this.transition===!1&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){Fu.setFromMatrixPosition(this.matrixWorld);let i=e.ray.origin.distanceTo(Fu);this.getObjectForDistance(i).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){Fu.setFromMatrixPosition(e.matrixWorld),q0.setFromMatrixPosition(this.matrixWorld);let n=Fu.distanceTo(q0)/e.zoom;t[0].object.visible=!0;let i,r;for(i=1,r=t.length;i<r;i++){let o=t[i].distance;if(t[i].object.visible&&this.transition===!1&&(o-=o*t[i].hysteresis),n>=o)t[i-1].object.visible=!1,t[i].object.visible=!0;else break}if(this._currentLevel=i-1,this._transitionProgress=0,this.transition===!0&&i<r&&t[i].hysteresis>0){let o=t[i].distance,a=o*(1-Math.min(t[i].hysteresis,1));n>a&&(t[i].object.visible=!0,this._transitionProgress=(n-a)/(o-a),i++)}for(;i<r;i++)t[i].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.transition=this.transition,t.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let o=n[i];t.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return t}},ys=new N,Yf=new N,Bu=new N,ku=new N,Di=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ys)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ys.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ys.copy(this.origin).addScaledVector(this.direction,t),ys.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Yf.copy(e).add(t).multiplyScalar(.5),Bu.copy(t).sub(e).normalize(),ku.copy(this.origin).sub(Yf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Bu),a=ku.dot(this.direction),l=-ku.dot(Bu),c=ku.lengthSq(),h=Math.abs(1-o*o),u,d,m,f;if(h>0)if(u=o*l-a,d=o*a-l,f=r*h,u>=0)if(d>=-f)if(d<=f){let _=1/h;u*=_,d*=_,m=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Yf).addScaledVector(Bu,d),m}intersectSphere(e,t){if(e.radius<0)return null;ys.subVectors(e.center,this.origin);let n=ys.dot(this.direction),i=ys.dot(ys)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ys)!==null}intersectTriangle(e,t,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,m=e.z-o.z,f=t.x-o.x,_=t.y-o.y,p=t.z-o.z,g=n.x-o.x,v=n.y-o.y,b=n.z-o.z,S=Math.abs(l),A=Math.abs(c),T=Math.abs(h),M,w,D,C,B,F,k,X,$,te,J,le;if(S>=A&&S>=T?(D=l,F=u,$=f,le=g,l>=0?(M=c,w=h,C=d,B=m,k=_,X=p,te=v,J=b):(M=h,w=c,C=m,B=d,k=p,X=_,te=b,J=v)):A>=T?(D=c,F=d,$=_,le=v,c>=0?(M=h,w=l,C=m,B=u,k=p,X=f,te=b,J=g):(M=l,w=h,C=u,B=m,k=f,X=p,te=g,J=b)):(D=h,F=m,$=p,le=b,h>=0?(M=l,w=c,C=u,B=d,k=f,X=_,te=g,J=v):(M=c,w=l,C=d,B=u,k=_,X=f,te=v,J=g)),D===0)return null;let ne=M/D,oe=w/D,Me=1/D,Ne=C-ne*F,je=B-oe*F,ce=k-ne*$,Te=X-oe*$,Ue=te-ne*le,Xe=J-oe*le,Re=Ue*Te-Xe*ce,We=Ne*Xe-je*Ue,Nt=ce*je-Te*Ne;if(i){if(Re<0||We<0||Nt<0)return null}else if((Re<0||We<0||Nt<0)&&(Re>0||We>0||Nt>0))return null;let Ze=Re+We+Nt;if(Ze===0)return null;let Je=Me*(Re*F+We*$+Nt*le);return(Ze>0?Je<0:Je>0)?null:this.at(Je/Ze,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ai=class extends en{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Ea,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Y0=new qe,Mr=new Di,zu=new Ht,Z0=new N,Gu=new N,Vu=new N,Hu=new N,K0=new N,$0=new N,J0=new N,Wu=new ae,Xu=new ae,qu=new ae,Zf=new rt,Yu=new rt,j0=new N,Zu=new N,Ft=class extends At{constructor(e=new et,t=new ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],o=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Yu.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Zf.fromBufferAttribute(o[c],t),a?Yu.addScaledVector(Zf,u):Yu.addScaledVector(Zf.sub(n),u))}n.add(Yu)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zu.copy(n.boundingSphere),zu.applyMatrix4(r),Mr.copy(e.ray).recast(e.near),!(zu.containsPoint(Mr.origin)===!1&&(Mr.intersectSphere(zu,Z0)===null||Mr.origin.distanceToSquared(Z0)>(e.far-e.near)**2))&&(Y0.copy(r).invert(),Mr.copy(e.ray).applyMatrix4(Y0),!(n.boundingBox!==null&&Mr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Mr)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,_=d.length;f<_;f++){let p=d[f],g=o[p.materialIndex],v=Math.max(p.start,m.start),b=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let S=v,A=b;S<A;S+=3){let T=a.getX(S),M=a.getX(S+1),w=a.getX(S+2);i=Ku(this,g,e,n,c,h,u,T,M,w),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let f=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let p=f,g=_;p<g;p+=3){let v=a.getX(p),b=a.getX(p+1),S=a.getX(p+2);i=Ku(this,o,e,n,c,h,u,v,b,S),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let f=0,_=d.length;f<_;f++){let p=d[f],g=o[p.materialIndex],v=Math.max(p.start,m.start),b=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let S=v,A=b;S<A;S+=3){let T=S,M=S+1,w=S+2;i=Ku(this,g,e,n,c,h,u,T,M,w),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let f=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let p=f,g=_;p<g;p+=3){let v=p,b=p+1,S=p+2;i=Ku(this,o,e,n,c,h,u,v,b,S),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function fv(s,e,t,n,i,r,o,a){let l;if(e.side===mn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Cs,a),l===null)return null;Zu.copy(a),Zu.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Zu);return c<t.near||c>t.far?null:{distance:c,point:Zu.clone(),object:s}}function Ku(s,e,t,n,i,r,o,a,l,c){s.getVertexAttribute("position",a,Gu),s.getVertexAttribute("position",l,Vu),s.getVertexAttribute("position",c,Hu);let h=fv(s,e,t,n,Gu,Vu,Hu,j0);if(h){let u=new N;js.getBarycoord(j0,Gu,Vu,Hu,u),i&&(s.getVertexAttribute("uv",a,Wu),s.getVertexAttribute("uv",l,Xu),s.getVertexAttribute("uv",c,qu),h.uv=new ae().addScaledVector(Wu,u.x).addScaledVector(Xu,u.y).addScaledVector(qu,u.z)),r&&(s.getVertexAttribute("uv1",a,Wu),s.getVertexAttribute("uv1",l,Xu),s.getVertexAttribute("uv1",c,qu),h.uv1=new ae().addScaledVector(Wu,u.x).addScaledVector(Xu,u.y).addScaledVector(qu,u.z)),o&&(s.getVertexAttribute("normal",a,K0),s.getVertexAttribute("normal",l,$0),s.getVertexAttribute("normal",c,J0),h.normal=new N().addScaledVector(K0,u.x).addScaledVector($0,u.y).addScaledVector(J0,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new N,materialIndex:0};js.getNormal(Gu,Vu,Hu,d.normal),h.face=d,h.barycoord=u}return h}var il=new rt,Q0=new rt,eg=new rt,tg=new rt,sl=new rt,$u=new N,Kf=new Ht,ng=new qe,$f=new Di,El=class extends Ft{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vh,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,$u),this.boundingBox.expandByPoint($u)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ht),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,$u),this.boundingSphere.expandByPoint($u)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kf.copy(this.boundingSphere),Kf.applyMatrix4(i),e.ray.intersectsSphere(Kf)!==!1&&(ng.copy(i).invert(),$f.copy(e.ray).applyMatrix4(ng),!(this.boundingBox!==null&&$f.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,$f)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(sl.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,sl),n.x=sl.x,n.y=sl.y,n.z=sl.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new rt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===vh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===qp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ce("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Q0.fromBufferAttribute(i.attributes.skinIndex,e),eg.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(il.copy(t),t.set(0,0,0,0)):(il.set(t.x,t.y,t.z,1),t.set(0,0,0)),il.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=eg.getComponent(r);if(o!==0){let a=Q0.getComponent(r);tg.copy(il).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(tg,o)}}return t.isVector4&&(t.w=il.w),t.applyMatrix4(this.bindMatrixInverse)}},Qo=class extends At{constructor(){super(),this.isBone=!0,this.type="Bone"}},kn=class extends $t{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Dt,h=Dt,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ig=new qe,pv=new qe,Tl=class s{constructor(e=[],t=[]){this.uuid=Si(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ce("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:pv;ig.multiplyMatrices(a,t[r]),ig.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new kn(t,e,e,_n,on);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ce("Skeleton: No bone found with UUID:",r),o=new Qo),this.bones.push(o),this.boneInverses.push(new qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Zi=class extends ot{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fo=new qe,sg=new qe,Ju=[],rg=new Vt,mv=new qe,rl=new Ft,ol=new Ht,Al=class extends Ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,mv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fo),rg.copy(e.boundingBox).applyMatrix4(Fo),this.boundingBox.union(rg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ht),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fo),ol.copy(e.boundingSphere).applyMatrix4(Fo),this.boundingSphere.union(ol)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(rl.geometry=this.geometry,rl.material=this.material,rl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ol.copy(this.boundingSphere),ol.applyMatrix4(n),e.ray.intersectsSphere(ol)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Fo),sg.multiplyMatrices(n,Fo),rl.matrixWorld=sg,rl.raycast(e,Ju);for(let o=0,a=Ju.length;o<a;o++){let l=Ju[o];l.instanceId=r,l.object=this,t.push(l)}Ju.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Zi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new kn(new Float32Array(i*this.count),i,this.count,uo,on));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},br=new Ht,gv=new ae(.5,.5),ju=new N,Ki=class{constructor(e=new qn,t=new qn,n=new qn,i=new qn,r=new qn,o=new qn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Yn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],m=r[7],f=r[8],_=r[9],p=r[10],g=r[11],v=r[12],b=r[13],S=r[14],A=r[15];if(i[0].setComponents(c-o,m-h,g-f,A-v).normalize(),i[1].setComponents(c+o,m+h,g+f,A+v).normalize(),i[2].setComponents(c+a,m+u,g+_,A+b).normalize(),i[3].setComponents(c-a,m-u,g-_,A-b).normalize(),n)i[4].setComponents(l,d,p,S).normalize(),i[5].setComponents(c-l,m-d,g-p,A-S).normalize();else if(i[4].setComponents(c-l,m-d,g-p,A-S).normalize(),t===Yn)i[5].setComponents(c+l,m+d,g+p,A+S).normalize();else if(t===Ks)i[5].setComponents(l,d,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),br.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),br.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(br)}intersectsSprite(e){br.center.set(0,0,0);let t=gv.distanceTo(e.center);return br.radius=.7071067811865476+t,br.applyMatrix4(e.matrixWorld),this.intersectsSphere(br)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ju.x=i.normal.x>0?e.max.x:e.min.x,ju.y=i.normal.y>0?e.max.y:e.min.y,ju.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ju)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},og=new qe,ea=class s{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];og.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ki),n[i].setFromProjectionMatrix(og,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Ki),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};function xv(s,e){return s-e}function _v(s,e){return s.z-e.z}function yv(s,e){return e.z-s.z}var hp=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}},Xn=new qe,vv=new Ie(1,1,1),Sv=new Ki,Mv=new ea,Qu=new Vt,Xi=new Ht,Jf=new N,ag=new N,lg=new N,bv=new N,jf=new hp,Pn=new Ft,eh=[];function wv(s,e,t=0){let n=e.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==e.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let o=0;o<n;o++)e.setComponent(r+t,o,s.getComponent(r,o))}else e.array.set(s.array,t*n);e.needsUpdate=!0}function qi(s,e){if(s.constructor!==e.constructor){let t=Math.min(s.length,e.length);for(let n=0;n<t;n++)e[n]=s[n]}else{let t=Math.min(s.length,e.length);e.set(new s.constructor(s.buffer,0,t))}}var Rl=class extends Ft{constructor(e,t,n=t*2,i){super(new et,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(e){if(e===0)return this._indirectTexture;let t=this._indirectTextures,n=t[e-1];return n===void 0&&(n=this._createIndirectTexture(),t[e-1]=n),n}_createIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e);return new kn(t,e,e,Aa,ui)}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new kn(t,e,e,_n,on);this._matricesTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new kn(t,e,e,_n,on);n.colorSpace=dt.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let o=e.getAttribute(r),{array:a,itemSize:l,normalized:c}=o,h=new a.constructor(n*l),u=new ot(h,l,c);t.setAttribute(r,u)}if(e.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new ot(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=e.getAttribute(n),r=t.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vt);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Xn),this.getBoundingBoxAt(r,Qu).applyMatrix4(Xn),e.union(Qu)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ht);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Xn),this.getBoundingSphereAt(r,Xi).applyMatrix4(Xn),e.union(Xi)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(i=C0(this._availableInstanceIds),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;Xn.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(vv.toArray(o.image.data,i*4),o.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let o=e.getIndex();if(o!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?o.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(l=C0(this._availableGeometryIds),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(i&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=a.vertexStart,c=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(let h in n.attributes){let u=t.getAttribute(h),d=n.getAttribute(h);wv(u,d,l);let m=u.itemSize;for(let f=u.count,_=c;f<_;f++){let p=l+f;for(let g=0;g<m;g++)d.setComponent(p,g,0)}d.needsUpdate=!0,d.addUpdateRange(l*m,c*m)}if(i){let h=a.indexStart,u=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let d=0;d<o.count;d++)r.setX(h+d,l+o.getX(d));for(let d=o.count,m=u;d<m;d++)r.setX(h+d,l);r.needsUpdate=!0,r.addUpdateRange(h,a.reservedIndexCount)}return a.start=i?a.indexStart:a.vertexStart,a.count=i?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,R0(this._availableGeometryIds,e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,R0(this._availableInstanceIds,e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,i=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),r=this.geometry;for(let o=0,a=n.length;o<a;o++){let l=i[o],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==t){let{indexStart:h,vertexStart:u,reservedIndexCount:d}=c,m=r.index,f=m.array,_=e-u;for(let p=h;p<h+d;p++)f[p]=f[p]+_;m.array.copyWithin(t,h,h+d),m.addUpdateRange(t,d),m.needsUpdate=!0,c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:h,reservedVertexCount:u}=c,d=r.attributes;for(let m in d){let f=d[m],{array:_,itemSize:p}=f;_.copyWithin(e*p,h*p,(h+u)*p),f.addUpdateRange(e*p,u*p),f.needsUpdate=!0}c.vertexStart=e}e+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){let r=new Vt,o=n.index,a=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;o&&(h=o.getX(h)),r.expandByPoint(Jf.fromBufferAttribute(a,h))}i.boundingBox=r}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){let r=new Ht;this.getBoundingBoxAt(e,Qu),Qu.getCenter(r.center);let o=n.index,a=n.attributes.position,l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let u=c;o&&(u=o.getX(u)),Jf.fromBufferAttribute(a,u),l=Math.max(l,r.center.distanceToSquared(Jf))}r.radius=Math.sqrt(l),i.boundingSphere=r}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,i=this._matricesTexture.image.data;return t.toArray(i,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(xv);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let i=new Int32Array(e),r=new Int32Array(e);qi(this._multiDrawCounts,i),qi(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r;let o=new Int32Array(e),a=new Int32Array(e),l=new Int32Array(e);qi(this._mergedDrawCounts,o),qi(this._mergedDrawStarts,a),qi(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=o,this._mergedDrawStarts=a,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=e;let c=this._indirectTexture,h=this._matricesTexture,u=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),qi(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),h.dispose(),this._initMatricesTexture(),qi(h.image.data,this._matricesTexture.image.data),u&&(u.dispose(),this._initColorsTexture(),qi(u.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new et,this._initializeGeometry(r));let o=this.geometry;r.index&&qi(r.index.array,o.index.array);for(let a in r.attributes)qi(r.attributes[a].array,o.attributes[a].array);this._visibilityChanged=!0}raycast(e,t){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,o=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),Xi.copy(this.boundingSphere),Xi.applyMatrix4(r),e.ray.intersectsSphere(Xi)!==!1){Pn.material=this.material,Pn.geometry.index=o.index,Pn.geometry.attributes=o.attributes,Pn.geometry.boundingBox===null&&(Pn.geometry.boundingBox=new Vt),Pn.geometry.boundingSphere===null&&(Pn.geometry.boundingSphere=new Ht);for(let a=0,l=n.length;a<l;a++){if(!n[a].visible||!n[a].active)continue;let c=n[a].geometryIndex,h=i[c];Pn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,Pn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Pn.geometry.boundingBox),this.getBoundingSphereAt(c,Pn.geometry.boundingSphere),Pn.raycast(e,eh);for(let u=0,d=eh.length;u<d;u++){let m=eh[u];m.object=this,m.batchId=a,t.push(m)}eh.length=0}Pn.material=null,Pn.geometry.index=null,Pn.geometry.attributes={},Pn.geometry.setDrawRange(0,1/0)}}copy(e,t){return super.copy(e,t),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this.customSort=e.customSort,this._geometryInfo=e._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox!==null?n.boundingBox.clone():null,boundingSphere:n.boundingSphere!==null?n.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(n=>({...n})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._multiDrawCount=e._multiDrawCount,this._mergedDrawCount=e._mergedDrawCount,this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture!==null?(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let e of this._indirectTextures)e!==void 0&&e.dispose();this._indirectTextures=[]}_updateDrawParameters(e,t,n,i="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=t.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,l=1;n.wireframe&&(l=2,a=t.attributes.position.count>65535?4:2);let c=this._instanceInfo,h=this._multiDrawStarts,u=this._multiDrawCounts,d=this._mergedDrawStarts,m=this._mergedDrawCounts,f=this._mergedDrawInstanceCounts,_=this._geometryInfo,p=this.perObjectFrustumCulled,g=r.image.data,v=e.isArrayCamera?Mv:Sv;p&&(e.isArrayCamera?v.setFromArrayCamera(e):(Xn.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),v.setFromProjectionMatrix(Xn,e.coordinateSystem,e.reversedDepth)));let b=0,S=0;if(this.sortObjects){Xn.copy(this.matrixWorld).invert(),ag.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Xn),lg.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(Xn);for(let M=0,w=c.length;M<w;M++)if(c[M].visible&&c[M].active){let D=c[M].geometryIndex;this.getMatrixAt(M,Xn),this.getBoundingSphereAt(D,Xi).applyMatrix4(Xn);let C=!1;if(p&&(C=!v.intersectsSphere(Xi)),!C){let B=_[D],F=bv.subVectors(Xi.center,ag).dot(lg);jf.push(B.start,B.count,F,M)}}let A=jf.list,T=this.customSort;T===null?A.sort(n.transparent?yv:_v):T.call(this,A,e);for(let M=0,w=A.length;M<w;M++){let D=A[M],C=D.start*a*l,B=D.count*l;i==="merged"?S>0&&d[S-1]===C&&m[S-1]===B?f[S-1]++:(d[S]=C,m[S]=B,f[S]=1,S++):(h[b]=C,u[b]=B),g[b]=D.index,b++}jf.reset()}else for(let A=0,T=c.length;A<T;A++)if(c[A].visible&&c[A].active){let M=c[A].geometryIndex,w=!1;if(p&&(this.getMatrixAt(A,Xn),this.getBoundingSphereAt(M,Xi).applyMatrix4(Xn),w=!v.intersectsSphere(Xi)),!w){let D=_[M],C=D.start*a*l,B=D.count*l;i==="merged"?S>0&&d[S-1]===C&&m[S-1]===B?f[S-1]++:(d[S]=C,m[S]=B,f[S]=1,S++):(h[b]=C,u[b]=B),g[b]=A,b++}}r.needsUpdate=!0,this._multiDrawCount=b,this._mergedDrawCount=S,this._multiDrawBytesPerElement=a,this._visibilityChanged=!1}onBeforeRender(e,t,n,i,r){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,i,r)}onBeforeShadow(e,t,n,i,r,o){e.isWebGPURenderer!==!0&&this._updateDrawParameters(i,r,o)}},pn=class extends en{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ph=new N,Lh=new N,cg=new qe,al=new Di,th=new Ht,Qf=new N,ug=new N,Ni=class extends At{constructor(e=new et,t=new pn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Ph.fromBufferAttribute(t,i-1),Lh.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ph.distanceTo(Lh);e.setAttribute("lineDistance",new Ae(n,1))}else Ce("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),th.copy(n.boundingSphere),th.applyMatrix4(i),th.radius+=r,e.ray.intersectsSphere(th)===!1)return;cg.copy(i).invert(),al.copy(e.ray).applyMatrix4(cg);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let m=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let _=m,p=f-1;_<p;_+=c){let g=h.getX(_),v=h.getX(_+1),b=nh(this,e,al,l,g,v,_);b&&t.push(b)}if(this.isLineLoop){let _=h.getX(f-1),p=h.getX(m),g=nh(this,e,al,l,_,p,f-1);g&&t.push(g)}}else{let m=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let _=m,p=f-1;_<p;_+=c){let g=nh(this,e,al,l,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){let _=nh(this,e,al,l,f-1,m,f-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function nh(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(Ph.fromBufferAttribute(a,i),Lh.fromBufferAttribute(a,r),t.distanceSqToSegment(Ph,Lh,Qf,ug)>n)return;Qf.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Qf);if(!(c<e.near||c>e.far))return{distance:c,point:ug.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var hg=new N,dg=new N,li=class extends Ni{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)hg.fromBufferAttribute(t,i),dg.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+hg.distanceTo(dg);e.setAttribute("lineDistance",new Ae(n,1))}else Ce("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Cl=class extends Ni{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ta=class extends en{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fg=new qe,dp=new Di,ih=new Ht,sh=new N,Il=class extends At{constructor(e=new et,t=new ta){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ih.copy(n.boundingSphere),ih.applyMatrix4(i),ih.radius+=r,e.ray.intersectsSphere(ih)===!1)return;fg.copy(i).invert(),dp.copy(e.ray).applyMatrix4(fg);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let f=d,_=m;f<_;f++){let p=c.getX(f);sh.fromBufferAttribute(u,p),pg(sh,p,l,i,e,t,this)}}else{let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let f=d,_=m;f<_;f++)sh.fromBufferAttribute(u,f),pg(sh,f,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function pg(s,e,t,n,i,r,o){let a=dp.distanceSqToPoint(s);if(a<t){let l=new N;dp.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Pl=class extends $t{constructor(e,t,n,i,r=Ot,o=Ot,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},Dh=class extends Pl{constructor(e,t,n,i,r,o,a,l){super({},e,t,n,i,r,o,a,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},Nh=class extends $t{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Dt,this.minFilter=Dt,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new Ln(Object.assign({},e.image)),this}},xi=class extends $t{constructor(e=[],t,n,i,r,o,a,l,c,h,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Uh=class extends xi{constructor(e,t,n,i,r,o){super(e,t,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=xn,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Oh=class extends xi{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,yi),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},er=class extends $t{constructor(e=[],t=yi,n,i,r,o,a,l,c,h){super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gr=class extends $t{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fh=class extends $t{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let h=e?e.parentNode:null;h!==null&&"requestPaint"in h&&(h.onpaint=()=>{this.needsUpdate=!0},h.requestPaint())}dispose(){let e=this.image?this.image.parentNode:null;e!==null&&"onpaint"in e&&(e.onpaint=null),super.dispose()}},$i=class extends $t{constructor(e,t,n=ui,i,r,o,a=Dt,l=Dt,c,h=Li,u=1){if(h!==Li&&h!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ln(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},na=class extends $i{constructor(e,t=ui,n=yi,i,r,o=Dt,a=Dt,l,c=Li){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ia=class extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ci=class s extends et{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,m=0;f("z","y","x",-1,-1,n,t,e,o,r,0),f("z","y","x",1,-1,n,t,-e,o,r,1),f("x","z","y",1,1,e,n,t,i,o,2),f("x","z","y",1,-1,e,n,-t,i,o,3),f("x","y","z",1,-1,e,t,n,i,r,4),f("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ae(c,3)),this.setAttribute("normal",new Ae(h,3)),this.setAttribute("uv",new Ae(u,2));function f(_,p,g,v,b,S,A,T,M,w,D){let C=S/M,B=A/w,F=S/2,k=A/2,X=T/2,$=M+1,te=w+1,J=0,le=0,ne=new N;for(let oe=0;oe<te;oe++){let Me=oe*B-k;for(let Ne=0;Ne<$;Ne++){let je=Ne*C-F;ne[_]=je*v,ne[p]=Me*b,ne[g]=X,c.push(ne.x,ne.y,ne.z),ne[_]=0,ne[p]=0,ne[g]=T>0?1:-1,h.push(ne.x,ne.y,ne.z),u.push(Ne/M),u.push(1-oe/w),J+=1}}for(let oe=0;oe<w;oe++)for(let Me=0;Me<M;Me++){let Ne=d+Me+$*oe,je=d+Me+$*(oe+1),ce=d+(Me+1)+$*(oe+1),Te=d+(Me+1)+$*oe;l.push(Ne,je,Te),l.push(je,ce,Te),le+=6}a.addGroup(m,le,D),m+=le,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ll=class s extends et{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,m=2*u+d,f=n*2+r,_=i+1,p=new N,g=new N;for(let v=0;v<=f;v++){let b=0,S=0,A=0,T=0;if(v<=n){let D=v/n,C=D*Math.PI/2;S=-h-e*Math.cos(C),A=e*Math.sin(C),T=-e*Math.cos(C),b=D*u}else if(v<=n+r){let D=(v-n)/r;S=-h+D*t,A=e,T=0,b=u+D*d}else{let D=(v-n-r)/n,C=D*Math.PI/2;S=h+e*Math.sin(C),A=e*Math.cos(C),T=e*Math.sin(C),b=u+d+D*u}let M=Math.max(0,Math.min(1,b/m)),w=0;v===0?w=-.5/i:v===f&&(w=.5/i);for(let D=0;D<=i;D++){let C=D/i,B=C*Math.PI*2,F=Math.sin(B),k=Math.cos(B);g.x=-A*k,g.y=S,g.z=A*F,a.push(g.x,g.y,g.z),p.set(-A*k,T,A*F),p.normalize(),l.push(p.x,p.y,p.z),c.push(C+w,M)}if(v>0){let D=(v-1)*_;for(let C=0;C<i;C++){let B=D+C,F=D+C+1,k=v*_+C,X=v*_+C+1;o.push(B,F,k),o.push(F,X,k)}}}this.setIndex(o),this.setAttribute("position",new Ae(a,3)),this.setAttribute("normal",new Ae(l,3)),this.setAttribute("uv",new Ae(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Dl=class s extends et{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new N,h=new ae;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let m=n+u/t*i;c.x=e*Math.cos(m),c.y=e*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ae(o,3)),this.setAttribute("normal",new Ae(a,3)),this.setAttribute("uv",new Ae(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},tr=class s extends et{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],m=[],f=0,_=[],p=n/2,g=0;v(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ae(u,3)),this.setAttribute("normal",new Ae(d,3)),this.setAttribute("uv",new Ae(m,2));function v(){let S=new N,A=new N,T=0,M=(t-e)/n;for(let w=0;w<=r;w++){let D=[],C=w/r,B=C*(t-e)+e;for(let F=0;F<=i;F++){let k=F/i,X=k*l+a,$=Math.sin(X),te=Math.cos(X);A.x=B*$,A.y=-C*n+p,A.z=B*te,u.push(A.x,A.y,A.z),S.set($,M,te).normalize(),d.push(S.x,S.y,S.z),m.push(k,1-C),D.push(f++)}_.push(D)}for(let w=0;w<i;w++)for(let D=0;D<r;D++){let C=_[D][w],B=_[D+1][w],F=_[D+1][w+1],k=_[D][w+1];(e>0||D!==0)&&(h.push(C,B,k),T+=3),(t>0||D!==r-1)&&(h.push(B,F,k),T+=3)}c.addGroup(g,T,0),g+=T}function b(S){let A=f,T=new ae,M=new N,w=0,D=S===!0?e:t,C=S===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,p*C,0),d.push(0,C,0),m.push(.5,.5),f++;let B=f;for(let F=0;F<=i;F++){let X=F/i*l+a,$=Math.cos(X),te=Math.sin(X);M.x=D*te,M.y=p*C,M.z=D*$,u.push(M.x,M.y,M.z),d.push(0,C,0),T.x=$*.5+.5,T.y=te*.5*C+.5,m.push(T.x,T.y),f++}for(let F=0;F<i;F++){let k=A+F,X=B+F;S===!0?h.push(X,X+1,k):h.push(X+1,X,k),w+=3}c.addGroup(g,w,S===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},sa=class s extends tr{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},bs=class s extends et{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new Ae(r,3)),this.setAttribute("normal",new Ae(r.slice(),3)),this.setAttribute("uv",new Ae(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let b=new N,S=new N,A=new N;for(let T=0;T<t.length;T+=3)m(t[T+0],b),m(t[T+1],S),m(t[T+2],A),l(b,S,A,v)}function l(v,b,S,A){let T=A+1,M=[];for(let w=0;w<=T;w++){M[w]=[];let D=v.clone().lerp(S,w/T),C=b.clone().lerp(S,w/T),B=T-w;for(let F=0;F<=B;F++)F===0&&w===T?M[w][F]=D:M[w][F]=D.clone().lerp(C,F/B)}for(let w=0;w<T;w++)for(let D=0;D<2*(T-w)-1;D++){let C=Math.floor(D/2);D%2===0?(d(M[w][C+1]),d(M[w+1][C]),d(M[w][C])):(d(M[w][C+1]),d(M[w+1][C+1]),d(M[w+1][C]))}}function c(v){let b=new N;for(let S=0;S<r.length;S+=3)b.x=r[S+0],b.y=r[S+1],b.z=r[S+2],b.normalize().multiplyScalar(v),r[S+0]=b.x,r[S+1]=b.y,r[S+2]=b.z}function h(){let v=new N;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let S=p(v)/2/Math.PI+.5,A=g(v)/Math.PI+.5;o.push(S,1-A)}f(),u()}function u(){for(let v=0;v<o.length;v+=6){let b=o[v+0],S=o[v+2],A=o[v+4],T=Math.max(b,S,A),M=Math.min(b,S,A);T>.9&&M<.1&&(b<.2&&(o[v+0]+=1),S<.2&&(o[v+2]+=1),A<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function m(v,b){let S=v*3;b.x=e[S+0],b.y=e[S+1],b.z=e[S+2]}function f(){let v=new N,b=new N,S=new N,A=new N,T=new ae,M=new ae,w=new ae;for(let D=0,C=0;D<r.length;D+=9,C+=6){v.set(r[D+0],r[D+1],r[D+2]),b.set(r[D+3],r[D+4],r[D+5]),S.set(r[D+6],r[D+7],r[D+8]),T.set(o[C+0],o[C+1]),M.set(o[C+2],o[C+3]),w.set(o[C+4],o[C+5]),A.copy(v).add(b).add(S).divideScalar(3);let B=p(A);_(T,C+0,v,B),_(M,C+2,b,B),_(w,C+4,S,B)}}function _(v,b,S,A){A<0&&v.x===1&&(o[b]=v.x-1),S.x===0&&S.z===0&&(o[b]=A/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}},Nl=class s extends bs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},rh=new N,oh=new N,ep=new N,ah=new js,Ul=class extends et{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(Ir*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,m=[];for(let f=0;f<l;f+=3){o?(c[0]=o.getX(f),c[1]=o.getX(f+1),c[2]=o.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:_,b:p,c:g}=ah;if(_.fromBufferAttribute(a,c[0]),p.fromBufferAttribute(a,c[1]),g.fromBufferAttribute(a,c[2]),ah.getNormal(ep),u[0]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,u[1]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,u[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){let b=(v+1)%3,S=u[v],A=u[b],T=ah[h[v]],M=ah[h[b]],w=`${S}_${A}`,D=`${A}_${S}`,C=d.get(D);C?(ep.dot(C.normal)<=r&&(m.push(T.x,T.y,T.z),m.push(M.x,M.y,M.z)),d.set(D,null)):d.has(w)||d.set(w,{index0:c[v],index1:c[b],normal:ep.clone()})}}for(let f of d.values())if(f){let{index0:_,index1:p}=f;rh.fromBufferAttribute(a,_),oh.fromBufferAttribute(a,p),m.push(rh.x,rh.y,rh.z),m.push(oh.x,oh.y,oh.z)}this.setAttribute("position",new Ae(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ce("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,m=(o-h)/d;return(i+m)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new ae:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,i=[],r=[],o=[],a=new N,l=new qe;for(let m=0;m<=e;m++){let f=m/e;i[m]=this.getTangentAt(f,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(i[m-1],i[m]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(Qe(i[m-1].dot(i[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,f))}o[m].crossVectors(i[m],r[m])}if(t===!0){let m=Math.acos(Qe(r[0].dot(r[e]),-1,1));m/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let f=1;f<=e;f++)r[f].applyMatrix4(l.makeRotationAxis(i[f],m*f)),o[f].crossVectors(i[f],r[f])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Vr=class extends Jn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ae){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,m=c-this.aY;l=d*h-m*u+this.aX,c=d*u+m*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ol=class extends Vr{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function hm(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,m=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,m*=h,i(o,a,d,m)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var mg=new N,gg=new N,tp=new hm,np=new hm,ip=new hm,Fl=class extends Jn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new N){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(gg.subVectors(i[0],i[1]).add(i[0]),c=gg);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(mg.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=mg),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(u),m),_=Math.pow(u.distanceToSquared(d),m),p=Math.pow(d.distanceToSquared(h),m);_<1e-4&&(_=1),f<1e-4&&(f=_),p<1e-4&&(p=_),tp.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,f,_,p),np.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,f,_,p),ip.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,f,_,p)}else this.curveType==="catmullrom"&&(tp.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),np.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ip.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(tp.calc(l),np.calc(l),ip.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new N().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xg(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function Ev(s,e){let t=1-s;return t*t*e}function Tv(s,e){return 2*(1-s)*s*e}function Av(s,e){return s*s*e}function dl(s,e,t,n){return Ev(s,e)+Tv(s,t)+Av(s,n)}function Rv(s,e){let t=1-s;return t*t*t*e}function Cv(s,e){let t=1-s;return 3*t*t*s*e}function Iv(s,e){return 3*(1-s)*s*s*e}function Pv(s,e){return s*s*s*e}function fl(s,e,t,n,i){return Rv(s,e)+Cv(s,t)+Iv(s,n)+Pv(s,i)}var ra=class extends Jn{constructor(e=new ae,t=new ae,n=new ae,i=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ae){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fl(e,i.x,r.x,o.x,a.x),fl(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bl=class extends Jn{constructor(e=new N,t=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new N){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fl(e,i.x,r.x,o.x,a.x),fl(e,i.y,r.y,o.y,a.y),fl(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oa=class extends Jn{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nr=class extends Jn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},aa=class extends Jn{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(dl(e,i.x,r.x,o.x),dl(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ir=class extends Jn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(dl(e,i.x,r.x,o.x),dl(e,i.y,r.y,o.y),dl(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},la=class extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(xg(a,l.x,c.x,h.x,u.x),xg(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ae().fromArray(i))}return this}},Bh=Object.freeze({__proto__:null,ArcCurve:Ol,CatmullRomCurve3:Fl,CubicBezierCurve:ra,CubicBezierCurve3:Bl,EllipseCurve:Vr,LineCurve:oa,LineCurve3:nr,QuadraticBezierCurve:aa,QuadraticBezierCurve3:ir,SplineCurve:la}),Hr=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Bh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Ji=class extends Hr{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new oa(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new aa(this.currentPoint.clone(),new ae(e,t),new ae(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new ra(this.currentPoint.clone(),new ae(e,t),new ae(n,i),new ae(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new la(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new Vr(e,t,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ji=class extends Ji{constructor(e){super(e),this.uuid=Si(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ji().fromJSON(i))}return this}};function Lv(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Wx(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Fv(s,e,r,t)),s.length>80*t){a=s[0],l=s[1];let h=a,u=l;for(let d=t;d<i;d+=t){let m=s[d],f=s[d+1];m<a&&(a=m),f<l&&(l=f),m>h&&(h=m),f>u&&(u=f)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return kl(r,o,t,a,l,c,0),o}function Wx(s,e,t,n,i){let r;if(i===Zv(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=_g(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=_g(o/n|0,s[o],s[o+1],r);return r&&ca(r,r.next)&&(Gl(r),r=r.next),r}function Wr(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(ca(t,t.next)||Yt(t.prev,t,t.next)===0)){if(Gl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function kl(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Vv(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Nv(s,n,i,r):Dv(s)){e.push(l.i,s.i,c.i),Gl(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Uv(Wr(s),e),kl(s,e,t,n,i,r,2)):o===2&&Ov(s,e,t,n,i,r):kl(Wr(s),e,t,n,i,r,1);break}}}function Dv(s){let e=s.prev,t=s,n=s.next;if(Yt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),d=Math.max(i,r,o),m=Math.max(a,l,c),f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=m&&ll(i,a,r,l,o,c,f.x,f.y)&&Yt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Nv(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Yt(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,m=Math.min(a,l,c),f=Math.min(h,u,d),_=Math.max(a,l,c),p=Math.max(h,u,d),g=fp(m,f,e,t,n),v=fp(_,p,e,t,n),b=s.prevZ,S=s.nextZ;for(;b&&b.z>=g&&S&&S.z<=v;){if(b.x>=m&&b.x<=_&&b.y>=f&&b.y<=p&&b!==i&&b!==o&&ll(a,h,l,u,c,d,b.x,b.y)&&Yt(b.prev,b,b.next)>=0||(b=b.prevZ,S.x>=m&&S.x<=_&&S.y>=f&&S.y<=p&&S!==i&&S!==o&&ll(a,h,l,u,c,d,S.x,S.y)&&Yt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;b&&b.z>=g;){if(b.x>=m&&b.x<=_&&b.y>=f&&b.y<=p&&b!==i&&b!==o&&ll(a,h,l,u,c,d,b.x,b.y)&&Yt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;S&&S.z<=v;){if(S.x>=m&&S.x<=_&&S.y>=f&&S.y<=p&&S!==i&&S!==o&&ll(a,h,l,u,c,d,S.x,S.y)&&Yt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Uv(s,e){let t=s;do{let n=t.prev,i=t.next.next;!ca(n,i)&&qx(n,t,t.next,i)&&zl(n,i)&&zl(i,n)&&(e.push(n.i,t.i,i.i),Gl(t),Gl(t.next),t=s=i),t=t.next}while(t!==s);return Wr(t)}function Ov(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Xv(o,a)){let l=Yx(o,a);o=Wr(o,o.next),l=Wr(l,l.next),kl(o,e,t,n,i,r,0),kl(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Fv(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=Wx(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Wv(c))}i.sort(Bv);for(let r=0;r<i.length;r++)t=kv(i[r],t);return t}function Bv(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function kv(s,e){let t=zv(s,e);if(!t)return e;let n=Yx(t,s);return Wr(n,n.next),Wr(t,t.next)}function zv(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(ca(s,t))return t;do{if(ca(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Xx(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);zl(t,s)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Gv(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Gv(s,e){return Yt(s.prev,s,e.prev)<0&&Yt(e.next,s,s.next)<0}function Vv(s,e,t,n){let i=s;do i.z===0&&(i.z=fp(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Hv(i)}function Hv(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function fp(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Wv(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Xx(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function ll(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&Xx(s,e,t,n,i,r,o,a)}function Xv(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!qv(s,e)&&(zl(s,e)&&zl(e,s)&&Yv(s,e)&&(Yt(s.prev,s,e.prev)||Yt(s,e.prev,e))||ca(s,e)&&Yt(s.prev,s,s.next)>0&&Yt(e.prev,e,e.next)>0)}function Yt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function ca(s,e){return s.x===e.x&&s.y===e.y}function qx(s,e,t,n){let i=ch(Yt(s,e,t)),r=ch(Yt(s,e,n)),o=ch(Yt(t,n,s)),a=ch(Yt(t,n,e));return!!(i!==r&&o!==a||i===0&&lh(s,t,e)||r===0&&lh(s,n,e)||o===0&&lh(t,s,n)||a===0&&lh(t,e,n))}function lh(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function ch(s){return s>0?1:s<0?-1:0}function qv(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&qx(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function zl(s,e){return Yt(s.prev,s,s.next)<0?Yt(s,e,s.next)>=0&&Yt(s,s.prev,e)>=0:Yt(s,e,s.prev)<0||Yt(s,s.next,e)<0}function Yv(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Yx(s,e){let t=pp(s.i,s.x,s.y),n=pp(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function _g(s,e,t,n){let i=pp(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Gl(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function pp(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zv(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var mp=class{static triangulate(e,t,n=2){return Lv(e,t,n)}},Zn=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];yg(e),vg(n,e);let o=e.length;t.forEach(yg);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,vg(n,t[l]);let a=mp.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function yg(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function vg(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Xr=class s extends et{constructor(e=new ji([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ae(i,3)),this.setAttribute("uv",new Ae(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:m-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Kv,b,S=!1,A,T,M,w;if(g){b=g.getSpacedPoints(h),S=!0,d=!1;let he=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(h,he),T=new N,M=new N,w=new N}d||(p=0,m=0,f=0,_=0);let D=a.extractPoints(c),C=D.shape,B=D.holes;!Zn.isClockWise(C)&&(C=C.reverse());for(let he=0,ye=B.length;he<ye;he++){let _e=B[he];Zn.isClockWise(_e)&&(B[he]=_e.reverse())}function k(he){let _e=10000000000000001e-36,Oe=he[0];for(let ve=1;ve<=he.length;ve++){let it=ve%he.length,He=he[it],lt=He.x-Oe.x,ct=He.y-Oe.y,bt=lt*lt+ct*ct,Z=Math.max(Math.abs(He.x),Math.abs(He.y),Math.abs(Oe.x),Math.abs(Oe.y)),Tt=_e*Z*Z;if(bt<=Tt){he.splice(it,1),ve--;continue}Oe=He}}k(C),B.forEach(k);let X=B.length,$=C;for(let he=0;he<X;he++){let ye=B[he];C=C.concat(ye)}function te(he,ye,_e){return ye||ze("ExtrudeGeometry: vec does not exist"),he.clone().addScaledVector(ye,_e)}let J=C.length;function le(he,ye,_e){let Oe,ve,it,He=he.x-ye.x,lt=he.y-ye.y,ct=_e.x-he.x,bt=_e.y-he.y,Z=He*He+lt*lt,Tt=He*bt-lt*ct;if(Math.abs(Tt)>Number.EPSILON){let ut=Math.sqrt(Z),Ut=Math.sqrt(ct*ct+bt*bt),Se=ye.x-lt/ut,Xt=ye.y+He/ut,Ke=_e.x-bt/Ut,H=_e.y+ct/Ut,y=((Ke-Se)*bt-(H-Xt)*ct)/(He*bt-lt*ct);Oe=Se+He*y-he.x,ve=Xt+lt*y-he.y;let x=Oe*Oe+ve*ve;if(x<=2)return new ae(Oe,ve);it=Math.sqrt(x/2)}else{let ut=!1;He>Number.EPSILON?ct>Number.EPSILON&&(ut=!0):He<-Number.EPSILON?ct<-Number.EPSILON&&(ut=!0):Math.sign(lt)===Math.sign(bt)&&(ut=!0),ut?(Oe=-lt,ve=He,it=Math.sqrt(Z)):(Oe=He,ve=lt,it=Math.sqrt(Z/2))}return new ae(Oe/it,ve/it)}let ne=[];for(let he=0,ye=$.length,_e=ye-1,Oe=he+1;he<ye;he++,_e++,Oe++)_e===ye&&(_e=0),Oe===ye&&(Oe=0),ne[he]=le($[he],$[_e],$[Oe]);let oe=[],Me,Ne=ne.concat();for(let he=0,ye=X;he<ye;he++){let _e=B[he];Me=[];for(let Oe=0,ve=_e.length,it=ve-1,He=Oe+1;Oe<ve;Oe++,it++,He++)it===ve&&(it=0),He===ve&&(He=0),Me[Oe]=le(_e[Oe],_e[it],_e[He]);oe.push(Me),Ne=Ne.concat(Me)}let je;if(p===0)je=Zn.triangulateShape($,B);else{let he=[],ye=[];for(let _e=0;_e<p;_e++){let Oe=_e/p,ve=m*Math.cos(Oe*Math.PI/2),it=f*Math.sin(Oe*Math.PI/2)+_;for(let He=0,lt=$.length;He<lt;He++){let ct=te($[He],ne[He],it);We(ct.x,ct.y,-ve),Oe===0&&he.push(ct)}for(let He=0,lt=X;He<lt;He++){let ct=B[He];Me=oe[He];let bt=[];for(let Z=0,Tt=ct.length;Z<Tt;Z++){let ut=te(ct[Z],Me[Z],it);We(ut.x,ut.y,-ve),Oe===0&&bt.push(ut)}Oe===0&&ye.push(bt)}}je=Zn.triangulateShape(he,ye)}let ce=je.length,Te=f+_;for(let he=0;he<J;he++){let ye=d?te(C[he],Ne[he],Te):C[he];S?(M.copy(A.normals[0]).multiplyScalar(ye.x),T.copy(A.binormals[0]).multiplyScalar(ye.y),w.copy(b[0]).add(M).add(T),We(w.x,w.y,w.z)):We(ye.x,ye.y,0)}for(let he=1;he<=h;he++)for(let ye=0;ye<J;ye++){let _e=d?te(C[ye],Ne[ye],Te):C[ye];S?(M.copy(A.normals[he]).multiplyScalar(_e.x),T.copy(A.binormals[he]).multiplyScalar(_e.y),w.copy(b[he]).add(M).add(T),We(w.x,w.y,w.z)):We(_e.x,_e.y,u/h*he)}for(let he=p-1;he>=0;he--){let ye=he/p,_e=m*Math.cos(ye*Math.PI/2),Oe=f*Math.sin(ye*Math.PI/2)+_;for(let ve=0,it=$.length;ve<it;ve++){let He=te($[ve],ne[ve],Oe);We(He.x,He.y,u+_e)}for(let ve=0,it=B.length;ve<it;ve++){let He=B[ve];Me=oe[ve];for(let lt=0,ct=He.length;lt<ct;lt++){let bt=te(He[lt],Me[lt],Oe);S?We(bt.x,bt.y+b[h-1].y,b[h-1].x+_e):We(bt.x,bt.y,u+_e)}}}Ue(),Xe();function Ue(){let he=i.length/3;if(d){let ye=0,_e=J*ye;for(let Oe=0;Oe<ce;Oe++){let ve=je[Oe];Nt(ve[2]+_e,ve[1]+_e,ve[0]+_e)}ye=h+p*2,_e=J*ye;for(let Oe=0;Oe<ce;Oe++){let ve=je[Oe];Nt(ve[0]+_e,ve[1]+_e,ve[2]+_e)}}else{for(let ye=0;ye<ce;ye++){let _e=je[ye];Nt(_e[2],_e[1],_e[0])}for(let ye=0;ye<ce;ye++){let _e=je[ye];Nt(_e[0]+J*h,_e[1]+J*h,_e[2]+J*h)}}n.addGroup(he,i.length/3-he,0)}function Xe(){let he=i.length/3,ye=0;Re($,ye),ye+=$.length;for(let _e=0,Oe=B.length;_e<Oe;_e++){let ve=B[_e];Re(ve,ye),ye+=ve.length}n.addGroup(he,i.length/3-he,1)}function Re(he,ye){let _e=he.length;for(;--_e>=0;){let Oe=_e,ve=_e-1;ve<0&&(ve=he.length-1);for(let it=0,He=h+p*2;it<He;it++){let lt=J*it,ct=J*(it+1),bt=ye+Oe+lt,Z=ye+ve+lt,Tt=ye+ve+ct,ut=ye+Oe+ct;Ze(bt,Z,Tt,ut)}}}function We(he,ye,_e){l.push(he),l.push(ye),l.push(_e)}function Nt(he,ye,_e){Je(he),Je(ye),Je(_e);let Oe=i.length/3,ve=v.generateTopUV(n,i,Oe-3,Oe-2,Oe-1);_t(ve[0]),_t(ve[1]),_t(ve[2])}function Ze(he,ye,_e,Oe){Je(he),Je(ye),Je(Oe),Je(ye),Je(_e),Je(Oe);let ve=i.length/3,it=v.generateSideWallUV(n,i,ve-6,ve-3,ve-2,ve-1);_t(it[0]),_t(it[1]),_t(it[3]),_t(it[1]),_t(it[2]),_t(it[3])}function Je(he){i.push(l[he*3+0]),i.push(l[he*3+1]),i.push(l[he*3+2])}function _t(he){r.push(he.x),r.push(he.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return $v(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Bh[i.type]().fromJSON(i)),new s(n,e.options)}},Kv={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new ae(r,o),new ae(a,l),new ae(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],m=e[i*3+1],f=e[i*3+2],_=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ae(o,1-l),new ae(c,1-u),new ae(d,1-f),new ae(_,1-g)]:[new ae(a,1-l),new ae(h,1-u),new ae(m,1-f),new ae(p,1-g)]}};function $v(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Vl=class s extends bs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Hl=class s extends et{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Qe(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new N,d=new ae,m=new N,f=new N,_=new N,p=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,m.x=g*1,m.y=-p,m.z=g*0,_.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:p=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,m.x=g*1,m.y=-p,m.z=g*0,f.copy(m),m.x+=_.x,m.y+=_.y,m.z+=_.z,m.normalize(),l.push(m.x,m.y,m.z),_.copy(f)}for(let v=0;v<=t;v++){let b=n+v*h*i,S=Math.sin(b),A=Math.cos(b);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*S,u.y=e[T].y,u.z=e[T].x*A,o.push(u.x,u.y,u.z),d.x=v/t,d.y=T/(e.length-1),a.push(d.x,d.y);let M=l[3*T+0]*S,w=l[3*T+1],D=l[3*T+0]*A;c.push(M,w,D)}}for(let v=0;v<t;v++)for(let b=0;b<e.length-1;b++){let S=b+v*e.length,A=S,T=S+e.length,M=S+e.length+1,w=S+1;r.push(A,T,w),r.push(M,w,T)}this.setIndex(r),this.setAttribute("position",new Ae(o,3)),this.setAttribute("uv",new Ae(a,2)),this.setAttribute("normal",new Ae(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},ua=class s extends bs{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},qr=class s extends et{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,d=t/l,m=[],f=[],_=[],p=[];for(let g=0;g<h;g++){let v=g*d-o;for(let b=0;b<c;b++){let S=b*u-r;f.push(S,-v,0),_.push(0,0,1),p.push(b/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let b=v+c*g,S=v+c*(g+1),A=v+1+c*(g+1),T=v+1+c*g;m.push(b,S,T),m.push(S,A,T)}this.setIndex(m),this.setAttribute("position",new Ae(f,3)),this.setAttribute("normal",new Ae(_,3)),this.setAttribute("uv",new Ae(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Wl=class s extends et{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/i,m=new N,f=new ae;for(let _=0;_<=i;_++){for(let p=0;p<=n;p++){let g=r+p/n*o;m.x=u*Math.cos(g),m.y=u*Math.sin(g),l.push(m.x,m.y,m.z),c.push(0,0,1),f.x=(m.x/t+1)/2,f.y=(m.y/t+1)/2,h.push(f.x,f.y)}u+=d}for(let _=0;_<i;_++){let p=_*(n+1);for(let g=0;g<n;g++){let v=g+p,b=v,S=v+n+1,A=v+n+2,T=v+1;a.push(b,S,T),a.push(S,A,T)}}this.setIndex(a),this.setAttribute("position",new Ae(l,3)),this.setAttribute("normal",new Ae(c,3)),this.setAttribute("uv",new Ae(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Yr=class s extends et{constructor(e=new ji([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ae(i,3)),this.setAttribute("normal",new Ae(r,3)),this.setAttribute("uv",new Ae(o,2));function c(h){let u=i.length/3,d=h.extractPoints(t),m=d.shape,f=d.holes;Zn.isClockWise(m)===!1&&(m=m.reverse());for(let p=0,g=f.length;p<g;p++){let v=f[p];Zn.isClockWise(v)===!0&&(f[p]=v.reverse())}let _=Zn.triangulateShape(m,f);for(let p=0,g=f.length;p<g;p++){let v=f[p];m=m.concat(v)}for(let p=0,g=m.length;p<g;p++){let v=m[p];i.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let p=0,g=_.length;p<g;p++){let v=_[p],b=v[0]+u,S=v[1]+u,A=v[2]+u;n.push(b,S,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Jv(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}};function Jv(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var ha=class s extends et{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new N,d=new N,m=[],f=[],_=[],p=[];for(let g=0;g<=n;g++){let v=[],b=g/n,S=o+b*a,A=e*Math.cos(S),T=Math.sqrt(e*e-A*A),M=0;g===0&&o===0?M=.5/t:g===n&&l===Math.PI&&(M=-.5/t);for(let w=0;w<=t;w++){let D=w/t,C=i+D*r;u.x=-T*Math.cos(C),u.y=A,u.z=T*Math.sin(C),f.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),p.push(D+M,1-b),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let b=h[g][v+1],S=h[g][v],A=h[g+1][v],T=h[g+1][v+1];(g!==0||o>0)&&m.push(b,S,T),(g!==n-1||l<Math.PI)&&m.push(S,A,T)}this.setIndex(m),this.setAttribute("position",new Ae(f,3)),this.setAttribute("normal",new Ae(_,3)),this.setAttribute("uv",new Ae(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Xl=class s extends bs{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},ql=class s extends et{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],d=new N,m=new N,f=new N;for(let _=0;_<=n;_++){let p=o+_/n*a;for(let g=0;g<=i;g++){let v=g/i*r;m.x=(e+t*Math.cos(p))*Math.cos(v),m.y=(e+t*Math.cos(p))*Math.sin(v),m.z=t*Math.sin(p),c.push(m.x,m.y,m.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),f.subVectors(m,d).normalize(),h.push(f.x,f.y,f.z),u.push(g/i),u.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=i;p++){let g=(i+1)*_+p-1,v=(i+1)*(_-1)+p-1,b=(i+1)*(_-1)+p,S=(i+1)*_+p;l.push(g,v,S),l.push(v,b,S)}this.setIndex(l),this.setAttribute("position",new Ae(c,3)),this.setAttribute("normal",new Ae(h,3)),this.setAttribute("uv",new Ae(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Yl=class s extends et{constructor(e=1,t=.4,n=64,i=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],h=[],u=new N,d=new N,m=new N,f=new N,_=new N,p=new N,g=new N;for(let b=0;b<=n;++b){let S=b/n*r*Math.PI*2;v(S,r,o,e,m),v(S+.01,r,o,e,f),p.subVectors(f,m),g.addVectors(f,m),_.crossVectors(p,g),g.crossVectors(_,p),_.normalize(),g.normalize();for(let A=0;A<=i;++A){let T=A/i*Math.PI*2,M=-t*Math.cos(T),w=t*Math.sin(T);u.x=m.x+(M*g.x+w*_.x),u.y=m.y+(M*g.y+w*_.y),u.z=m.z+(M*g.z+w*_.z),l.push(u.x,u.y,u.z),d.subVectors(u,m).normalize(),c.push(d.x,d.y,d.z),h.push(b/n),h.push(A/i)}}for(let b=1;b<=n;b++)for(let S=1;S<=i;S++){let A=(i+1)*(b-1)+(S-1),T=(i+1)*b+(S-1),M=(i+1)*b+S,w=(i+1)*(b-1)+S;a.push(A,T,w),a.push(T,M,w)}this.setIndex(a),this.setAttribute("position",new Ae(l,3)),this.setAttribute("normal",new Ae(c,3)),this.setAttribute("uv",new Ae(h,2));function v(b,S,A,T,M){let w=Math.cos(b),D=Math.sin(b),C=A/S*b,B=Math.cos(C);M.x=T*(2+B)*.5*w,M.y=T*(2+B)*D*.5,M.z=T*Math.sin(C)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Zr=class s extends et{constructor(e=new ir(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,c=new ae,h=new N,u=[],d=[],m=[],f=[];_(),this.setIndex(f),this.setAttribute("position",new Ae(u,3)),this.setAttribute("normal",new Ae(d,3)),this.setAttribute("uv",new Ae(m,2));function _(){for(let b=0;b<t;b++)p(b);p(r===!1?t:0),v(),g()}function p(b){h=e.getPointAt(b/t,h);let S=o.normals[b],A=o.binormals[b];for(let T=0;T<=i;T++){let M=T/i*Math.PI*2,w=Math.sin(M),D=-Math.cos(M);l.x=D*S.x+w*A.x,l.y=D*S.y+w*A.y,l.z=D*S.z+w*A.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let b=1;b<=t;b++)for(let S=1;S<=i;S++){let A=(i+1)*(b-1)+(S-1),T=(i+1)*b+(S-1),M=(i+1)*b+S,w=(i+1)*(b-1)+S;f.push(A,T,w),f.push(T,M,w)}}function v(){for(let b=0;b<=t;b++)for(let S=0;S<=i;S++)c.x=b/t,c.y=S/i,m.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Bh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Kr=class extends et{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new N,r=new N;if(e.index!==null){let o=e.attributes.position,a=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start,m=u.count;for(let f=d,_=Math.min(a.count,d+m);f<_;f+=3)for(let p=0;p<3;p++){let g=a.getX(f+p),v=a.getX(f+(p+1)%3);i.fromBufferAttribute(o,g),r.fromBufferAttribute(o,v),Sg(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,u=3*a+(c+1)%3;i.fromBufferAttribute(o,h),r.fromBufferAttribute(o,u),Sg(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Ae(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Sg(s,e,t){let n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}var Mg=Object.freeze({__proto__:null,BoxGeometry:ci,CapsuleGeometry:Ll,CircleGeometry:Dl,ConeGeometry:sa,CylinderGeometry:tr,DodecahedronGeometry:Nl,EdgesGeometry:Ul,ExtrudeGeometry:Xr,IcosahedronGeometry:Vl,LatheGeometry:Hl,OctahedronGeometry:ua,PlaneGeometry:qr,PolyhedronGeometry:bs,RingGeometry:Wl,ShapeGeometry:Yr,SphereGeometry:ha,TetrahedronGeometry:Xl,TorusGeometry:ql,TorusKnotGeometry:Yl,TubeGeometry:Zr,WireframeGeometry:Kr}),Zl=class extends en{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ie(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function ho(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(bg(i))i.isRenderTargetTexture?(Ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(bg(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Dn(s){let e={};for(let t=0;t<s.length;t++){let n=ho(s[t]);for(let i in n)e[i]=n[i]}return e}function bg(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function jv(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function dm(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var ur={clone:ho,merge:Dn},Qv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,e1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vn=class extends en{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qv,this.fragmentShader=e1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ho(e.uniforms),this.uniformsGroups=jv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ie().setHex(i.value);break;case"v2":this.uniforms[n].value=new ae().fromArray(i.value);break;case"v3":this.uniforms[n].value=new N().fromArray(i.value);break;case"v4":this.uniforms[n].value=new rt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new st().fromArray(i.value);break;case"m4":this.uniforms[n].value=new qe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},da=class extends vn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ws=class extends en{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=is,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$r=class extends ws{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return rn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){rn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Kl=class extends en{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ie(16777215),this.specular=new Ie(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=is,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Ea,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$l=class extends en{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ie(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=is,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Jl=class extends en{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=is,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},jl=class extends en{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=is,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Ea,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fa=class extends en{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pa=class extends en{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Ql=class extends en{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Ie(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=is,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}},ec=class extends pn{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Ci(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Wo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Zx(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function gp(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function Kx(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}function t1(s,e,t,n,i=30){let r=s.clone();r.name=e;let o=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),u=[],d=[];for(let m=0;m<c.times.length;++m){let f=c.times[m]*i;if(!(f<t||f>=n)){u.push(c.times[m]);for(let _=0;_<h;++_)d.push(c.values[m*h+_])}}u.length!==0&&(c.times=Ci(u,c.times.constructor),c.values=Ci(d,c.values.constructor),o.push(c))}r.tracks=o;let a=1/0;for(let l=0;l<r.tracks.length;++l)a>r.tracks[l].times[0]&&(a=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*a);return r.resetDuration(),r}function n1(s,e=0,t=s,n=30){n<=0&&(n=30);let i=t.tracks.length,r=e/n;for(let o=0;o<i;++o){let a=t.tracks[o],l=a.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(g){return g.name===a.name&&g.ValueTypeName===l});if(c===void 0)continue;let h=0,u=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let d=0,m=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=m/3);let f=a.times.length-1,_;if(r<=a.times[0]){let g=h,v=u-h;_=a.values.slice(g,v)}else if(r>=a.times[f]){let g=f*u+h,v=g+u-h;_=a.values.slice(g,v)}else{let g=a.createInterpolant();g.evaluate(r),_=g.resultBuffer.slice()}l==="quaternion"&&new Gt().fromArray(_).normalize().conjugate().toArray(_);let p=c.times.length;for(let g=0;g<p;++g)if(l==="quaternion")for(let v=0;v<m;v+=4){let b=g*m+v;Gt.multiplyQuaternionsFlat(c.values,b,_,0,c.values,b)}else{let v=g*m+d,b=m-d*2;for(let S=0;S<b;++S)c.values[v+S]-=_[S]}}return s.blendMode=Hd,s}var kh=class{static convertArray(e,t){return Ci(e,t)}static isTypedArray(e){return Ox(e)}static hasTangents(e){return Wo(e)}static getKeyframeOrder(e){return Zx(e)}static sortedArray(e,t,n){return gp(e,t,n)}static flattenJSON(e,t,n,i){Kx(e,t,n,i)}static subclip(e,t,n,i,r=30){return t1(e,t,n,i,r)}static makeClipAdditive(e,t=0,n=e,i=30){return n1(e,t,n,i)}},Es=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},tc=class extends Es{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xs,endingEnd:Xs}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case qs:r=e,a=2*t-n;break;case qo:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qs:o=e,l=2*n-t;break;case qo:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,f=(n-t)/(i-t),_=f*f,p=_*f,g=-d*p+2*d*_-d*f,v=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*f+1,b=(-1-m)*p+(1.5+m)*_+.5*f,S=m*p-m*_;for(let A=0;A!==a;++A)r[A]=g*o[h+A]+v*o[c+A]+b*o[l+A]+S*o[u+A];return r}},ma=class extends Es{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},nc=class extends Es{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ic=class extends Es{interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let f=(n-t)/(i-t),_=1-f;for(let p=0;p!==a;++p)r[p]=o[c+p]*_+o[l+p]*f;return r}let d=a*2,m=e-1;for(let f=0;f!==a;++f){let _=o[c+f],p=o[l+f],g=m*d+f*2,v=u[g],b=u[g+1],S=e*d+f*2,A=h[S],T=h[S+1],M=s1(n,t,v,A,i);r[f]=$x(M,_,b,T,p)}return r}};function $x(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function i1(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function s1(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){let a=$x(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;let l=i1(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var zn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ci(t,this.TimeBufferType),this.values=Ci(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ci(e.times,Array),values:Ci(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Wo(e.settings)&&(n.settings={inTangents:Ci(e.settings.inTangents,Array),outTangents:Ci(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ma(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ic(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Zs:t=this.InterpolantFactoryMethodDiscrete;break;case Lr:t=this.InterpolantFactoryMethodLinear;break;case cl:t=this.InterpolantFactoryMethodSmooth;break;case Sh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ce("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zs;case this.InterpolantFactoryMethodLinear:return Lr;case this.InterpolantFactoryMethodSmooth:return cl;case this.InterpolantFactoryMethodBezier:return Sh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Wo(this.settings)&&(wg(this.settings.inTangents,e),wg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Wo(this.settings)&&(Eg(this.settings.inTangents,e),Eg(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ze("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Ox(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===cl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,d=u-n,m=u+n;for(let f=0;f!==n;++f){let _=t[u+f];if(_!==t[d+f]||_!==t[m+f]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let m=0;m!==n;++m)t[d+m]=t[u+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Wo(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function wg(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Eg(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Lr;var Qi=class extends zn{constructor(e,t,n){super(e,t,n)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Zs;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var ga=class extends zn{constructor(e,t,n,i){super(e,t,n,i)}};ga.prototype.ValueTypeName="color";var Jr=class extends zn{constructor(e,t,n,i){super(e,t,n,i)}};Jr.prototype.ValueTypeName="number";var sc=class extends Es{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)Gt.slerpFlat(r,0,o,c-a,o,c,l);return r}},jr=class extends zn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new sc(this.times,this.values,this.getValueSize(),e)}};jr.prototype.ValueTypeName="quaternion";jr.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends zn{constructor(e,t,n){super(e,t,n)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Zs;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var xa=class extends zn{constructor(e,t,n,i){super(e,t,n,i)}};xa.prototype.ValueTypeName="vector";var sr=class{constructor(e="",t=-1,n=[],i=iu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Si(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(o1(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(zn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=Zx(l);l=gp(l,1,h),c=gp(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Jr(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function r1(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Jr;case"vector":case"vector2":case"vector3":case"vector4":return xa;case"color":return ga;case"quaternion":return jr;case"bool":case"boolean":return Qi;case"string":return es}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function o1(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=r1(s.type);if(s.times===void 0){let n=[],i=[];Kx(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Wo(s.settings)&&(t.settings={inTangents:Ci(s.settings.inTangents,Float32Array),outTangents:Ci(s.settings.outTangents,Float32Array)}),t}var Pi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Tg(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Tg(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Tg(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var _a=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let m=c[u],f=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fm=new _a,Sn=class{constructor(e){this.manager=e!==void 0?e:fm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Sn.DEFAULT_MATERIAL_NAME="__DEFAULT";var vs={},xp=class extends Error{constructor(e,t){super(e),this.response=t}},_i=class extends Sn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Pi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(vs[e]!==void 0){vs[e].push({onLoad:t,onProgress:n,onError:i});return}vs[e]=[],vs[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ce("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=vs[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),m=d?parseInt(d):0,f=m!==0,_=0,p=new ReadableStream({start(g){v();function v(){u.read().then(({done:b,value:S})=>{if(b)g.close();else{_+=S.byteLength;let A=new ProgressEvent("progress",{lengthComputable:f,loaded:_,total:m});for(let T=0,M=h.length;T<M;T++){let w=h[T];w.onProgress&&w.onProgress(A)}g.enqueue(S),v()}},b=>{g.error(b)})}}});return new Response(p)}else throw new xp(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,m=new TextDecoder(d);return c.arrayBuffer().then(f=>m.decode(f))}}}).then(c=>{Pi.add(`file:${e}`,c);let h=vs[e];delete vs[e];for(let u=0,d=h.length;u<d;u++){let m=h[u];m.onLoad&&m.onLoad(c)}}).catch(c=>{let h=vs[e];if(h===void 0)throw this.manager.itemError(e),c;delete vs[e];for(let u=0,d=h.length;u<d;u++){let m=h[u];m.onError&&m.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},zh=class extends Sn{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new _i(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(l){i?i(l):ze(l),r.manager.itemError(e)}},n,i)}parse(e){let t=[];for(let n=0;n<e.length;n++){let i=sr.parse(e[n]);t.push(i)}return t}},Gh=class extends Sn{constructor(e){super(e)}load(e,t,n,i){let r=this,o=[],a=new xi,l=new _i(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(u){l.load(e[u],function(d){let m=r.parse(d,!0);o[u]={width:m.width,height:m.height,format:m.format,mipmaps:m.mipmaps},c+=1,c===6&&(m.mipmapCount===1&&(a.minFilter=Ot),a.image=o,a.format=m.format,a.needsUpdate=!0,t&&t(a))},n,i)}if(Array.isArray(e))for(let u=0,d=e.length;u<d;++u)h(u);else l.load(e,function(u){let d=r.parse(u,!0);if(d.isCubemap){let m=d.mipmaps.length/d.mipmapCount;for(let f=0;f<m;f++){o[f]={mipmaps:[]};for(let _=0;_<d.mipmapCount;_++)o[f].mipmaps.push(d.mipmaps[f*d.mipmapCount+_]),o[f].format=d.format,o[f].width=d.width,o[f].height=d.height}a.image=o}else a.image.width=d.width,a.image.height=d.height,a.mipmaps=d.mipmaps;d.mipmapCount===1&&(a.minFilter=Ot),a.format=d.format,a.needsUpdate=!0,t&&t(a)},n,i);return a}},Bo=new WeakMap,rr=class extends Sn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Pi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Bo.get(o);u===void 0&&(u=[],Bo.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=Ko("img");function l(){h(),t&&t(this);let u=Bo.get(this)||[];for(let d=0;d<u.length;d++){let m=u[d];m.onLoad&&m.onLoad(this)}Bo.delete(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),Pi.remove(`image:${e}`);let d=Bo.get(this)||[];for(let m=0;m<d.length;m++){let f=d[m];f.onError&&f.onError(u)}Bo.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Pi.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}},Vh=class extends Sn{constructor(e){super(e)}load(e,t,n,i){let r=new er;r.colorSpace=nn;let o=new rr(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let a=0;function l(c){o.load(e[c],function(h){r.images[c]=h,a++,a===6&&(r.needsUpdate=!0,t&&t(r))},void 0,i)}for(let c=0;c<e.length;++c)l(c);return r}},Hh=class extends Sn{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new kn,a=new _i(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(l){let c;try{c=r.parse(l)}catch(h){i!==void 0?i(h):ze(h);return}r._applyTexData(o,c),t&&t(o,c)},n,i),o}createDataTexture(e){let t=new kn;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:xn,e.wrapT=t.wrapT!==void 0?t.wrapT:xn,e.magFilter=t.magFilter!==void 0?t.magFilter:Ot,e.minFilter=t.minFilter!==void 0?t.minFilter:Ot,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=jn),t.mipmapCount===1&&(e.minFilter=Ot),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},Wh=class extends Sn{constructor(e){super(e)}load(e,t,n,i){let r=new $t,o=new rr(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Ui=class extends At{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},rc=class extends Ui{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},sp=new qe,Ag=new N,Rg=new N,Qr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ki,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ag.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ag),Rg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){sp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(sp,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===Ks||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(sp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},uh=new N,hh=new Gt,Yi=new N,eo=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(uh,hh,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uh,hh,Yi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(uh,hh,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uh,hh,Yi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Hs=new N,Cg=new ae,Ig=new ae,sn=class extends eo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Dr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ir*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Dr*2*Math.atan(Math.tan(Ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hs.x,Hs.y).multiplyScalar(-e/Hs.z),Hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hs.x,Hs.y).multiplyScalar(-e/Hs.z)}getViewSize(e,t){return this.getViewBounds(e,Cg,Ig),t.subVectors(Ig,Cg)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ir*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_p=class extends Qr{constructor(){super(new sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Dr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},oc=class extends Ui{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new _p}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},yp=class extends Qr{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}},ac=class extends Ui{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new yp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ts=class extends eo{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vp=class extends Qr{constructor(){super(new Ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lc=class extends Ui{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new vp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},cc=class extends Ui{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},uc=class extends Ui{constructor(e,t,n=10,i=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e,t){return super.copy(e,t),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},ya=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new N)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,i=e.y,r=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.282095),t.addScaledVector(o[1],.488603*i),t.addScaledVector(o[2],.488603*r),t.addScaledVector(o[3],.488603*n),t.addScaledVector(o[4],1.092548*(n*i)),t.addScaledVector(o[5],1.092548*(i*r)),t.addScaledVector(o[6],.315392*(3*r*r-1)),t.addScaledVector(o[7],1.092548*(n*r)),t.addScaledVector(o[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){let n=e.x,i=e.y,r=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.886227),t.addScaledVector(o[1],2*.511664*i),t.addScaledVector(o[2],2*.511664*r),t.addScaledVector(o[3],2*.511664*n),t.addScaledVector(o[4],2*.429043*n*i),t.addScaledVector(o[5],2*.429043*i*r),t.addScaledVector(o[6],.743125*r*r-.247708),t.addScaledVector(o[7],2*.429043*n*r),t.addScaledVector(o[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){let n=e.x,i=e.y,r=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*r,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*r,t[6]=.315392*(3*r*r-1),t[7]=1.092548*n*r,t[8]=.546274*(n*n-i*i)}},hc=class extends Ui{constructor(e=new ya,t=1){super(void 0,t),rn('LightProbe: "LightProbe" has been removed. Use "LightProbeGrid" or "Scene.environment" instead.'),this.isLightProbe=!0,this.type="LightProbe",this.sh=e}copy(e,t){return super.copy(e,t),this.sh.copy(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},Pg={},dc=class s extends Sn{constructor(e){super(e),this.textures={}}load(e,t,n,i){let r=this,o=new _i(r.manager);o.setPriority(r.priority),o.setCache(r.cache),o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(l){i?i(l):ze(l),r.manager.itemError(e)}},n,i)}parse(e){let t=this.createMaterialFromType(e.type);return t.fromJSON(e,this.textures),t}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return s.createMaterialFromType(e)}static createMaterialFromType(e){let n={ShadowMaterial:Zl,SpriteMaterial:jo,RawShaderMaterial:da,ShaderMaterial:vn,PointsMaterial:ta,MeshPhysicalMaterial:$r,MeshStandardMaterial:ws,MeshPhongMaterial:Kl,MeshToonMaterial:$l,MeshNormalMaterial:Jl,MeshLambertMaterial:jl,MeshDepthMaterial:fa,MeshDistanceMaterial:pa,MeshBasicMaterial:ai,MeshMatcapMaterial:Ql,LineDashedMaterial:ec,LineBasicMaterial:pn,Material:en,...Pg}[e],i;return n===void 0?(rn(`MaterialLoader: Unknown material type "${e}". Use .registerMaterial() before starting the deserialization process.`),i=new en):i=new n,i}static registerMaterial(e,t){Pg[e]=t}},va=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},to=class extends et{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ts=class extends Qs{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},fc=class extends Sn{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new _i(r.manager);o.setPriority(r.priority),o.setCache(r.cache),o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(l){i?i(l):ze(l),r.manager.itemError(e)}},n,i)}parse(e){let t={},n={};function i(m,f){if(t[f]!==void 0)return t[f];let p=m.interleavedBuffers[f],g=r(m,p.buffer),v=Ho(p.type,g),b;return p.isInstancedInterleavedBuffer?b=new ts(v,p.stride,p.meshPerAttribute):b=new Qs(v,p.stride),b.uuid=p.uuid,p.usage!==void 0&&b.setUsage(p.usage),t[f]=b,b}function r(m,f){if(n[f]!==void 0)return n[f];let p=m.arrayBuffers[f],g=new Uint32Array(p).buffer;return n[f]=g,g}let o=e.isInstancedBufferGeometry?new to:new et;e.isInstancedBufferGeometry&&typeof e.instanceCount=="number"&&(o.instanceCount=e.instanceCount);let a=e.data.index;if(a!==void 0){let m=Ho(a.type,a.array);o.setIndex(new ot(m,1))}let l=e.data.attributes;for(let m in l){let f=l[m],_;if(f.isInterleavedBufferAttribute){let p=i(e.data,f.data);_=new yn(p,f.itemSize,f.offset,f.normalized)}else{let p=Ho(f.type,f.array);f.isInstancedBufferAttribute?_=new Zi(p,f.itemSize,f.normalized,f.meshPerAttribute):_=new ot(p,f.itemSize,f.normalized)}f.name!==void 0&&(_.name=f.name),f.usage!==void 0&&_.setUsage(f.usage),f.gpuType!==void 0&&(_.gpuType=f.gpuType),o.setAttribute(m,_)}let c=e.data.morphAttributes;if(c)for(let m in c){let f=c[m],_=[];for(let p=0,g=f.length;p<g;p++){let v=f[p],b;if(v.isInterleavedBufferAttribute){let S=i(e.data,v.data);b=new yn(S,v.itemSize,v.offset,v.normalized)}else{let S=Ho(v.type,v.array);b=new ot(S,v.itemSize,v.normalized)}v.name!==void 0&&(b.name=v.name),v.usage!==void 0&&b.setUsage(v.usage),v.gpuType!==void 0&&(b.gpuType=v.gpuType),_.push(b)}o.morphAttributes[m]=_}e.data.morphTargetsRelative&&(o.morphTargetsRelative=!0);let u=e.data.groups||e.data.drawcalls||e.data.offsets;if(u!==void 0)for(let m=0,f=u.length;m!==f;++m){let _=u[m],p=_.count===null?1/0:_.count;o.addGroup(_.start,p,_.materialIndex)}let d=e.data.boundingSphere;return d!==void 0&&(o.boundingSphere=new Ht().fromJSON(d)),e.name&&(o.name=e.name),e.userData&&(o.userData=e.userData),o}},rp={},Xh=class extends Sn{constructor(e){super(e)}load(e,t,n,i){let r=this,o=this.path===""?va.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||o;let a=new _i(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){let c=null;try{c=JSON.parse(l)}catch(u){i!==void 0&&i(u),ze("ObjectLoader: Can't parse "+e+".",u.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+e)),ze("ObjectLoader: Can't load "+e);return}r.parse(c,t)},n,i)}async loadAsync(e,t){let n=this,i=this.path===""?va.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||i;let r=new _i(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let o=await r.loadAsync(e,t),a;try{a=JSON.parse(o)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+e+". "+c.message)}let l=a.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(a)}parse(e,t){let n=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,i),o=this.parseImages(e.images,function(){t!==void 0&&t(c)}),a=this.parseTextures(e.textures,o),l=this.parseMaterials(e.materials,a),c=this.parseObject(e.object,r,l,a,n),h=this.parseSkeletons(e.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),t!==void 0){let u=!1;for(let d in o)if(o[d].data instanceof HTMLImageElement){u=!0;break}u===!1&&t(c)}return c}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,n),r=await this.parseImagesAsync(e.images),o=this.parseTextures(e.textures,r),a=this.parseMaterials(e.materials,o),l=this.parseObject(e.object,i,a,o,t),c=this.parseSkeletons(e.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(e,t){rp[e]=t}parseShapes(e){let t={};if(e!==void 0)for(let n=0,i=e.length;n<i;n++){let r=new ji().fromJSON(e[n]);t[r.uuid]=r}return t}parseSkeletons(e,t){let n={},i={};if(t.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),e!==void 0)for(let r=0,o=e.length;r<o;r++){let a=new Tl().fromJSON(e[r],i);n[a.uuid]=a}return n}parseGeometries(e,t){let n={};if(e!==void 0){let i=new fc;for(let r=0,o=e.length;r<o;r++){let a,l=e[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":a=i.parse(l);break;default:l.type in Mg?a=Mg[l.type].fromJSON(l,t):l.type in rp?a=rp[l.type].fromJSON(l,t):Ce(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}a.uuid=l.uuid,l.name!==void 0&&(a.name=l.name),l.userData!==void 0&&(a.userData=l.userData),n[l.uuid]=a}}return n}parseMaterials(e,t){let n={},i={};if(e!==void 0){let r=new dc;r.setTextures(t);for(let o=0,a=e.length;o<a;o++){let l=e[o];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let i=e[n],r=sr.parse(i);t[r.uuid]=r}return t}parseImages(e,t){let n=this,i={},r;function o(l){return l=n.manager.resolveURL(l),n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function a(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return o(h)}else return l.data?{data:Ho(l.type,l.data),width:l.width,height:l.height}:null}if(e!==void 0&&e.length>0){let l=new _a(t);r=new rr(l),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=e.length;c<h;c++){let u=e[c],d=u.url;if(Array.isArray(d)){let m=[];for(let f=0,_=d.length;f<_;f++){let p=d[f],g=a(p);g!==null&&(g instanceof HTMLImageElement?m.push(g):m.push(new kn(g.data,g.width,g.height)))}i[u.uuid]=new Ln(m)}else{let m=a(u.url);i[u.uuid]=new Ln(m)}}}return i}async parseImagesAsync(e){let t=this,n={},i;async function r(o){if(typeof o=="string"){let a=o,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(a)?a:t.resourcePath+a;return await i.loadAsync(l)}else return o.data?{data:Ho(o.type,o.data),width:o.width,height:o.height}:null}if(e!==void 0&&e.length>0){i=new rr(this.manager),i.setPriority(this.priority),i.setCache(this.cache),i.setCrossOrigin(this.crossOrigin);for(let o=0,a=e.length;o<a;o++){let l=e[o],c=l.url;if(Array.isArray(c)){let h=[];for(let u=0,d=c.length;u<d;u++){let m=c[u],f=await r(m);f!==null&&(f instanceof HTMLImageElement?h.push(f):h.push(new kn(f.data,f.width,f.height)))}n[l.uuid]=new Ln(h)}else{let h=await r(l.url);n[l.uuid]=new Ln(h)}}}return n}parseTextures(e,t){function n(r,o){return typeof r=="number"?r:(Ce("ObjectLoader.parseTexture: Constant should be in numeric form.",r),o[r])}let i={};if(e!==void 0)for(let r=0,o=e.length;r<o;r++){let a=e[r];a.image===void 0&&Ce('ObjectLoader: No "image" specified for',a.uuid),t[a.image]===void 0&&Ce("ObjectLoader: Undefined image",a.image);let l=t[a.image],c=l.data,h;Array.isArray(c)?(h=new er,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new kn:h=new $t,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=a.uuid,a.name!==void 0&&(h.name=a.name),a.mapping!==void 0&&(h.mapping=n(a.mapping,a1)),a.channel!==void 0&&(h.channel=a.channel),a.offset!==void 0&&h.offset.fromArray(a.offset),a.repeat!==void 0&&h.repeat.fromArray(a.repeat),a.center!==void 0&&h.center.fromArray(a.center),a.rotation!==void 0&&(h.rotation=a.rotation),a.wrap!==void 0&&(h.wrapS=n(a.wrap[0],Lg),h.wrapT=n(a.wrap[1],Lg)),a.format!==void 0&&(h.format=a.format),a.internalFormat!==void 0&&(h.internalFormat=a.internalFormat),a.type!==void 0&&(h.type=a.type),a.colorSpace!==void 0&&(h.colorSpace=a.colorSpace),a.minFilter!==void 0&&(h.minFilter=n(a.minFilter,Dg)),a.magFilter!==void 0&&(h.magFilter=n(a.magFilter,Dg)),a.anisotropy!==void 0&&(h.anisotropy=a.anisotropy),a.flipY!==void 0&&(h.flipY=a.flipY),a.generateMipmaps!==void 0&&(h.generateMipmaps=a.generateMipmaps),a.mipmapsAutoUpdate!==void 0&&(h.mipmapsAutoUpdate=a.mipmapsAutoUpdate),a.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=a.premultiplyAlpha),a.unpackAlignment!==void 0&&(h.unpackAlignment=a.unpackAlignment),a.compareFunction!==void 0&&(h.compareFunction=a.compareFunction),a.normalized!==void 0&&(h.normalized=a.normalized),a.userData!==void 0&&(h.userData=a.userData),i[a.uuid]=h}return i}parseObject(e,t,n,i,r){let o;function a(d){return t[d]===void 0&&Ce("ObjectLoader: Undefined geometry",d),t[d]}function l(d){if(d!==void 0){if(Array.isArray(d)){let m=[];for(let f=0,_=d.length;f<_;f++){let p=d[f];n[p]===void 0&&Ce("ObjectLoader: Undefined material",p),m.push(n[p])}return m}return n[d]===void 0&&Ce("ObjectLoader: Undefined material",d),n[d]}}function c(d){return i[d]===void 0&&Ce("ObjectLoader: Undefined texture",d),i[d]}let h,u;switch(e.type){case"Scene":o=new Js,e.background!==void 0&&(Number.isInteger(e.background)?o.background=new Ie(e.background):o.background=c(e.background)),e.environment!==void 0&&(o.environment=c(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?o.fog=new Ml(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(o.fog=new Sl(e.fog.color,e.fog.density)),e.fog.name!==""&&(o.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(o.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(o.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&o.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(o.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&o.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":o=new sn(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(o.focus=e.focus),e.zoom!==void 0&&(o.zoom=e.zoom),e.filmGauge!==void 0&&(o.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(o.filmOffset=e.filmOffset),e.view!==void 0&&(o.view=Object.assign({},e.view)),o.updateProjectionMatrix();break;case"OrthographicCamera":o=new Ts(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(o.zoom=e.zoom),e.view!==void 0&&(o.view=Object.assign({},e.view)),o.updateProjectionMatrix();break;case"AmbientLight":o=new cc(e.color,e.intensity);break;case"DirectionalLight":o=new lc(e.color,e.intensity),o.target=e.target||"";break;case"PointLight":o=new ac(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":o=new uc(e.color,e.intensity,e.width,e.height);break;case"SpotLight":o=new oc(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),o.target=e.target||"",e.map!==void 0&&(o.map=c(e.map));break;case"HemisphereLight":o=new rc(e.color,e.groundColor,e.intensity);break;case"LightProbe":let d=new ya().fromArray(e.sh);o=new hc(d,e.intensity);break;case"SkinnedMesh":h=a(e.geometry),u=l(e.material),o=new El(h,u),e.bindMode!==void 0&&(o.bindMode=e.bindMode),e.bindMatrix!==void 0&&o.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(o.skeleton=e.skeleton);break;case"Mesh":h=a(e.geometry),u=l(e.material),o=new Ft(h,u);break;case"InstancedMesh":h=a(e.geometry),u=l(e.material);let m=e.count,f=e.instanceMatrix,_=e.instanceColor;o=new Al(h,u,m),o.instanceMatrix=new Zi(new Float32Array(f.array),16),_!==void 0&&(o.instanceColor=new Zi(new Float32Array(_.array),_.itemSize)),e.morphTexture!==void 0&&(o.morphTexture=c(e.morphTexture.uuid));break;case"BatchedMesh":h=a(e.geometry),u=l(e.material),o=new Rl(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,u),o.geometry=h,o.perObjectFrustumCulled=e.perObjectFrustumCulled,o.sortObjects=e.sortObjects,o._drawRanges=e.drawRanges,o._reservedRanges=e.reservedRanges,o._geometryInfo=e.geometryInfo.map(p=>{let g=null,v=null;return p.boundingBox!==void 0&&(g=new Vt().fromJSON(p.boundingBox)),p.boundingSphere!==void 0&&(v=new Ht().fromJSON(p.boundingSphere)),{...p,boundingBox:g,boundingSphere:v}}),o._instanceInfo=e.instanceInfo,o._availableInstanceIds=e.availableInstanceIds.slice().sort((p,g)=>p-g),o._availableGeometryIds=e.availableGeometryIds.slice().sort((p,g)=>p-g),o._nextIndexStart=e.nextIndexStart,o._nextVertexStart=e.nextVertexStart,o._geometryCount=e.geometryCount,o._maxInstanceCount=e.maxInstanceCount,o._maxVertexCount=e.maxVertexCount,o._maxIndexCount=e.maxIndexCount,o._geometryInitialized=e.geometryInitialized,o._matricesTexture=c(e.matricesTexture.uuid),o._indirectTexture=c(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(o._colorsTexture=c(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(o.boundingSphere=new Ht().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(o.boundingBox=new Vt().fromJSON(e.boundingBox));break;case"LOD":o=new wl;break;case"Line":o=new Ni(a(e.geometry),l(e.material));break;case"LineLoop":o=new Cl(a(e.geometry),l(e.material));break;case"LineSegments":o=new li(a(e.geometry),l(e.material));break;case"PointCloud":case"Points":o=new Il(a(e.geometry),l(e.material));break;case"Sprite":o=new bl(l(e.material)),e.center!==void 0&&o.center.fromArray(e.center);break;case"Group":o=new Ii;break;case"Bone":o=new Qo;break;default:o=new At}if(o.uuid=e.uuid,e.name!==void 0&&(o.name=e.name),e.pivot!==void 0&&(o.pivot=new N().fromArray(e.pivot)),e.matrix!==void 0?(o.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(o.matrixAutoUpdate=e.matrixAutoUpdate),o.matrixAutoUpdate&&(o.matrix.decompose(o.position,o.quaternion,o.scale),o.pivot!==null&&o.position.copy(o.pivot).applyMatrix4(o.matrix).sub(o.pivot))):(e.position!==void 0&&o.position.fromArray(e.position),e.rotation!==void 0&&o.rotation.fromArray(e.rotation),e.quaternion!==void 0&&o.quaternion.fromArray(e.quaternion),e.scale!==void 0&&o.scale.fromArray(e.scale)),e.matrixWorldAutoUpdate!==void 0&&(o.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate),e.up!==void 0&&o.up.fromArray(e.up),e.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),e.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=e.morphTargetInfluences.slice()),e.castShadow!==void 0&&(o.castShadow=e.castShadow),e.receiveShadow!==void 0&&(o.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(o.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(o.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(o.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(o.shadow.radius=e.shadow.radius),e.shadow.autoUpdate!==void 0&&(o.shadow.autoUpdate=e.shadow.autoUpdate),e.shadow.blurSamples!==void 0&&(o.shadow.blurSamples=e.shadow.blurSamples),e.shadow.focus!==void 0&&(o.shadow.focus=e.shadow.focus),e.shadow.aspect!==void 0&&(o.shadow.aspect=e.shadow.aspect),e.shadow.mapSize!==void 0&&o.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.mapType!==void 0&&(o.shadow.mapType=e.shadow.mapType),e.shadow.camera!==void 0&&(o.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(o.visible=e.visible),e.frustumCulled!==void 0&&(o.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(o.renderOrder=e.renderOrder),e.static!==void 0&&(o.static=e.static),e.count!==void 0&&(o.count=e.count),e.userData!==void 0&&(o.userData=e.userData),e.layers!==void 0&&(o.layers.mask=e.layers),e.children!==void 0){let d=e.children;for(let m=0;m<d.length;m++)o.add(this.parseObject(d[m],t,n,i,r))}if(e.animations!==void 0){let d=e.animations;for(let m=0;m<d.length;m++){let f=d[m];o.animations.push(r[f])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(o.autoUpdate=e.autoUpdate),e.transition!==void 0&&(o.transition=e.transition);let d=e.levels;for(let m=0;m<d.length;m++){let f=d[m],_=o.getObjectByProperty("uuid",f.object);_!==void 0&&o.addLevel(_,f.distance,f.hysteresis)}}return o}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=t[n.skeleton];i===void 0?Ce("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,i=e.getObjectByProperty("uuid",n);i!==void 0?t.target=i:t.target=new At}})}},a1={UVMapping:Sc,CubeReflectionMapping:yi,CubeRefractionMapping:ns,EquirectangularReflectionMapping:oo,EquirectangularRefractionMapping:ao},Lg={RepeatWrapping:Kn,ClampToEdgeWrapping:xn,MirroredRepeatWrapping:Ys},Dg={NearestFilter:Dt,NearestMipmapNearestFilter:lr,NearestMipmapLinearFilter:lo,LinearFilter:Ot,LinearMipmapNearestFilter:Ta,LinearMipmapLinearFilter:jn},op=new WeakMap,qh=class extends Sn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ce("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ce("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Pi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{op.has(o)===!0?(i&&i(op.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Pi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),op.set(l,c),Pi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Pi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},dh,Sa=class{static getContext(){return dh===void 0&&(dh=new(window.AudioContext||window.webkitAudioContext)),dh}static setContext(e){dh=e}},Yh=class extends Sn{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new _i(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){try{let c=l.slice(0),h=Sa.getContext(),u=e+"#decode";r.manager.itemStart(u),h.decodeAudioData(c,function(d){t(d),r.manager.itemEnd(u)}).catch(function(d){a(d),r.manager.itemEnd(u)})}catch(c){a(c)}},n,i);function a(l){i?i(l):ze(l),r.manager.itemError(e)}}},Ng=new qe,Ug=new qe,wr=new qe,Zh=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new sn,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new sn,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,wr.copy(e.projectionMatrix);let i=t.eyeSep/2,r=i*t.near/t.focus,o=t.near*Math.tan(Ir*t.fov*.5)/t.zoom,a,l;Ug.elements[12]=-i,Ng.elements[12]=i,a=-o*t.aspect+r,l=o*t.aspect+r,wr.elements[0]=2*t.near/(l-a),wr.elements[8]=(l+a)/(l-a),this.cameraL.projectionMatrix.copy(wr),a=-o*t.aspect-r,l=o*t.aspect-r,wr.elements[0]=2*t.near/(l-a),wr.elements[8]=(l+a)/(l-a),this.cameraR.projectionMatrix.copy(wr)}this.cameraL.matrix.copy(e.matrixWorld).multiply(Ug),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(e.matrixWorld).multiply(Ng),this.cameraR.matrixWorldNeedsUpdate=!0}},ko=-90,zo=1,no=class extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new sn(ko,zo,e,t);i.layers=this.layers,this.add(i);let r=new sn(ko,zo,e,t);r.layers=this.layers,this.add(r);let o=new sn(ko,zo,e,t);o.layers=this.layers,this.add(o);let a=new sn(ko,zo,e,t);a.layers=this.layers,this.add(a);let l=new sn(ko,zo,e,t);l.layers=this.layers,this.add(l);let c=new sn(ko,zo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,m),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},pc=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},mc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=l1.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function l1(){this._document.hidden===!1&&this.reset()}var Er=new N,ap=new Gt,c1=new N,Tr=new N,Ar=new N,Kh=class extends At{constructor(){super(),this.type="AudioListener",this.context=Sa.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new mc}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e),this._timer.update();let t=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(Er,ap,c1),Tr.set(0,0,-1).applyQuaternion(ap),Ar.set(0,1,0).applyQuaternion(ap),t.positionX){let n=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(Er.x,n),t.positionY.linearRampToValueAtTime(Er.y,n),t.positionZ.linearRampToValueAtTime(Er.z,n),t.forwardX.linearRampToValueAtTime(Tr.x,n),t.forwardY.linearRampToValueAtTime(Tr.y,n),t.forwardZ.linearRampToValueAtTime(Tr.z,n),t.upX.linearRampToValueAtTime(Ar.x,n),t.upY.linearRampToValueAtTime(Ar.y,n),t.upZ.linearRampToValueAtTime(Ar.z,n)}else t.setPosition(Er.x,Er.y,Er.z),t.setOrientation(Tr.x,Tr.y,Tr.z,Ar.x,Ar.y,Ar.z)}},gc=class extends At{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){Ce("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){Ce("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){Ce("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){Ce("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){Ce("Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(Ce("Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){Ce("Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(Ce("Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},Rr=new N,Og=new Gt,u1=new N,Cr=new N,$h=class extends gc{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Rr,Og,u1),Cr.set(0,0,1).applyQuaternion(Og);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(Rr.x,n),t.positionY.linearRampToValueAtTime(Rr.y,n),t.positionZ.linearRampToValueAtTime(Rr.z,n),t.orientationX.linearRampToValueAtTime(Cr.x,n),t.orientationY.linearRampToValueAtTime(Cr.y,n),t.orientationZ.linearRampToValueAtTime(Cr.z,n)}else t.setPosition(Rr.x,Rr.y,Rr.z),t.setOrientation(Cr.x,Cr.y,Cr.z)}},Jh=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},xc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){Gt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;Gt.multiplyQuaternionsFlat(e,o,e,t,e,n),Gt.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},pm="\\[\\]\\.:\\/",h1=new RegExp("["+pm+"]","g"),mm="[^"+pm+"]",d1="[^"+pm.replace("\\.","")+"]",f1=/((?:WC+[\/:])*)/.source.replace("WC",mm),p1=/(WCOD+)?/.source.replace("WCOD",d1),m1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mm),g1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mm),x1=new RegExp("^"+f1+p1+m1+g1+"$"),_1=["material","materials","bones","map"],fh=["__proto__","constructor","prototype"],Sp=class{constructor(e,t,n){let i=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(h1,"")}static parseTrackName(e){let t=x1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);_1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(fh.includes(n)||fh.includes(t.objectIndex)||fh.includes(i)||fh.includes(r)){ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=Sp;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jh=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Si(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,i=arguments.length;n!==i;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,o=r.length,a,l=e.length,c=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let d=arguments[h],m=d.uuid,f=t[m];if(f===void 0){f=l++,t[m]=f,e.push(d);for(let _=0,p=o;_!==p;++_)r[_].push(new Mt(d,n[_],i[_]))}else if(f<c){a=e[f];let _=--c,p=e[_];t[p.uuid]=f,e[f]=p,t[m]=_,e[_]=d;for(let g=0,v=o;g!==v;++g){let b=r[g],S=b[_],A=b[f];b[f]=S,A===void 0&&(A=new Mt(d,n[g],i[g])),b[_]=A}}else e[f]!==a&&ze("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let o=0,a=arguments.length;o!==a;++o){let l=arguments[o],c=l.uuid,h=t[c];if(h!==void 0&&h>=r){let u=r++,d=e[u];t[d.uuid]=h,e[h]=d,t[c]=u,e[u]=l;for(let m=0,f=i;m!==f;++m){let _=n[m],p=_[u],g=_[h];_[h]=p,_[u]=g}}}this.nCachedObjects_=r}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,o=e.length;for(let a=0,l=arguments.length;a!==l;++a){let c=arguments[a],h=c.uuid,u=t[h];if(u!==void 0)if(delete t[h],u<r){let d=--r,m=e[d],f=--o,_=e[f];u!==d&&(t[m.uuid]=u),e[u]=m,d!==f&&(t[_.uuid]=d),e[d]=_,e.pop();for(let p=0,g=i;p!==g;++p){let v=n[p],b=v[d],S=v[f];v[u]=b,v[d]=S,v.pop()}}else{let d=--o,m=e[d];u!==d&&(t[m.uuid]=u),e[u]=m,e.pop();for(let f=0,_=i;f!==_;++f){let p=n[f];p[u]=p[d],p.pop()}}}this.nCachedObjects_=r}subscribe_(e,t){let n=this._bindingsIndicesByPath,i=n[e],r=this._bindings;if(i!==void 0)return r[i];let o=this._paths,a=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,u=new Array(c);i=r.length,n[e]=i,o.push(e),a.push(t),r.push(u);for(let d=h,m=l.length;d!==m;++d){let f=l[d];u[d]=new Mt(f,e,t)}return u}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let i=this._paths,r=this._parsedPaths,o=this._bindings,a=o.length-1,l=o[a],c=i[a];t[c]=n,o[n]=l,o.pop(),r[n]=r[a],r.pop(),i[n]=i[a],i.pop()}}},_c=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:Xs,endingEnd:Xs};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Zp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Hd:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case iu:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===Kp;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===Yp){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings,r=i.endingStart,o=i.endingEnd;if(n?(i.endingStart=qs,i.endingEnd=qs):(e?i.endingStart=this.zeroSlopeAtStart?qs:Xs:i.endingStart=qo,t?i.endingEnd=this.zeroSlopeAtEnd?qs:Xs:i.endingEnd=qo),i.endingStart!==r||i.endingEnd!==o){let a=this._interpolants;for(let l=0,c=a.length;l!==c;++l)a[l]._cachedIndex=0}}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},y1=new Float32Array(1),Qh=class extends $n{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let u=0;u!==r;++u){let d=i[u],m=d.name,f=h.get(m);if(f!==void 0)++f.referenceCount,o[u]=f;else{if(f=o[u],f!==void 0){f._cacheIndex===null&&(++f.referenceCount,this._addInactiveBinding(f,l,m));continue}let _=t&&t._propertyBindings[u].binding.parsedPath;f=new xc(Mt.create(n,m,_),d.ValueTypeName,d.getValueSize()),++f.referenceCount,this._addInactiveBinding(f,l,m),o[u]=f}a[u].resultBuffer=f.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip.get(i);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r.get(t);if(o===void 0)o={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,o);else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o.get(r),l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,d=(e._localRoot||this._root).uuid;u.delete(d),l.length===0&&o.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i.get(t);o===void 0&&(o=new Map,i.set(t,o)),o.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o.get(i),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),a.delete(r),a.size===0&&o.delete(i)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new ma(new Float32Array(2),new Float32Array(2),1,y1),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?sr.findByName(i,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip.get(a),c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=iu),l!==void 0){let u=l.actionByRoot.get(r);if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new _c(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?sr.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip.get(o);return a!==void 0&&a.actionByRoot.get(i)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i.get(n);if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}i.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o of n.values()){let a=o.actionByRoot.get(t);a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}let i=this._bindingsByRootAndName,r=i.get(t);if(r!==void 0)for(let o of r.values())o.restoreOriginalState(),this._removeInactiveBinding(o)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},ed=class extends Jo{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isRenderTarget3D=!0,this.depth=n;for(let r=0;r<this.textures.length;r++){let o=new Or(null,e,t,n);o.isRenderTargetTexture=!0,o.renderTarget=this,this.textures[r]=o}this._setTextureOptions(i)}},td=class s{constructor(e){this.value=e}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},v1=0,nd=class extends $n{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:v1++}),this.name="",this.usage=su,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,i=t.length;n<i;n++){let r=t[n];Array.isArray(r)?this.uniforms.push(r.map(o=>o.clone())):this.uniforms.push(r.clone())}return this}clone(){return new this.constructor().copy(this)}},id=class{constructor(e,t,n,i,r,o=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=i,this.count=r,this.normalized=o,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},Fg=new qe,sd=class{constructor(e,t,n=0,i=1/0){this.ray=new Di(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Fg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fg),this}intersectObject(e,t=!0,n=[]){return Mp(e,this,n,t),n.sort(Bg),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Mp(e[i],this,n,t);return n.sort(Bg),n}};function Bg(s,e){return s.distance-e.distance}function Mp(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Mp(r[o],e,t,!0)}}var rd=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ce("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},io=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Qe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Qe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},od=class{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},ad=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}},kg=new ae,yc=class{constructor(e=new ae(1/0,1/0),t=new ae(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=kg.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kg).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},zg=new N,ph=new N,Go=new N,Vo=new N,lp=new N,S1=new N,M1=new N,Ma=class{constructor(e=new N,t=new N){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){zg.subVectors(e,this.start),ph.subVectors(this.end,this.start);let n=ph.dot(ph);if(n===0)return 0;let r=ph.dot(zg)/n;return t&&(r=Qe(r,0,1)),r}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=S1,n=M1){let i=10000000000000001e-32,r,o,a=this.start,l=e.start,c=this.end,h=e.end;Go.subVectors(c,a),Vo.subVectors(h,l),lp.subVectors(a,l);let u=Go.dot(Go),d=Vo.dot(Vo),m=Vo.dot(lp);if(u<=i&&d<=i)return t.copy(a),n.copy(l),t.distanceToSquared(n);if(u<=i)r=0,o=m/d,o=Qe(o,0,1);else{let f=Go.dot(lp);if(d<=i)o=0,r=Qe(-f/u,0,1);else{let _=Go.dot(Vo),p=u*d-_*_;p!==0?r=Qe((_*m-f*d)/p,0,1):r=0,o=(_*r+m)/d,o<0?(o=0,r=Qe(-f/u,0,1)):o>1&&(o=1,r=Qe((_-f)/u,0,1))}}return t.copy(a).addScaledVector(Go,r),n.copy(l).addScaledVector(Vo,o),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Gg=new N,ld=class extends At{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new et,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let o=0,a=1,l=32;o<l;o++,a++){let c=o/l*Math.PI*2,h=a/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new Ae(i,3));let r=new pn({fog:!1,toneMapped:!1});this.cone=new li(n,r),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),Gg.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Gg),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Ws=new N,mh=new qe,cp=new qe,cd=class extends li{constructor(e){let t=Jx(e),n=new et,i=[],r=[];for(let c=0;c<t.length;c++){let h=t[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new Ae(i,3)),n.setAttribute("color",new Ae(r,3));let o=new pn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,o),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let a=new Ie(255),l=new Ie(65280);this.setColors(a,l)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,i=n.getAttribute("position");cp.copy(this.root.matrixWorld).invert();for(let r=0,o=0;r<t.length;r++){let a=t[r];a.parent&&a.parent.isBone&&(mh.multiplyMatrices(cp,a.matrixWorld),Ws.setFromMatrixPosition(mh),i.setXYZ(o,Ws.x,Ws.y,Ws.z),mh.multiplyMatrices(cp,a.parent.matrixWorld),Ws.setFromMatrixPosition(mh),i.setXYZ(o+1,Ws.x,Ws.y,Ws.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,e.r,e.g,e.b),i.setXYZ(r+1,t.r,t.g,t.b);return i.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Jx(s){let e=[];s.isBone===!0&&e.push(s);for(let t=0;t<s.children.length;t++)e.push(...Jx(s.children[t]));return e}var ud=class extends Ft{constructor(e,t,n){let i=new ha(t,4,2),r=new ai({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},b1=new N,Vg=new Ie,Hg=new Ie,hd=class extends At{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new ua(t);i.rotateY(Math.PI*.5),this.material=new ai({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),o=new Float32Array(r.count*3);i.setAttribute("color",new ot(o,3)),this.add(new Ft(i,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");Vg.copy(this.light.color),Hg.copy(this.light.groundColor);for(let n=0,i=t.count;n<i;n++){let r=n<i/2?Vg:Hg;t.setXYZ(n,r.r,r.g,r.b)}t.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),e.lookAt(b1.setFromMatrixPosition(this.light.matrixWorld).negate())}},dd=class extends li{constructor(e=10,t=10,n=4473924,i=8947848){n=new Ie(n),i=new Ie(i);let r=t/2,o=e/t,a=e/2,l=[],c=[];for(let d=0,m=0,f=-a;d<=t;d++,f+=o){l.push(-a,0,f,a,0,f),l.push(f,0,-a,f,0,a);let _=d===r?n:i;_.toArray(c,m),m+=3,_.toArray(c,m),m+=3,_.toArray(c,m),m+=3,_.toArray(c,m),m+=3}let h=new et;h.setAttribute("position",new Ae(l,3)),h.setAttribute("color",new Ae(c,3));let u=new pn({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},fd=class extends li{constructor(e=10,t=16,n=8,i=64,r=4473924,o=8947848){r=new Ie(r),o=new Ie(o);let a=[],l=[];if(t>1)for(let u=0;u<t;u++){let d=u/t*(Math.PI*2),m=Math.sin(d)*e,f=Math.cos(d)*e;a.push(0,0,0),a.push(m,0,f);let _=u&1?r:o;l.push(_.r,_.g,_.b),l.push(_.r,_.g,_.b)}for(let u=0;u<n;u++){let d=u&1?r:o,m=e-e/n*u;for(let f=0;f<i;f++){let _=f/i*(Math.PI*2),p=Math.sin(_)*m,g=Math.cos(_)*m;a.push(p,0,g),l.push(d.r,d.g,d.b),_=(f+1)/i*(Math.PI*2),p=Math.sin(_)*m,g=Math.cos(_)*m,a.push(p,0,g),l.push(d.r,d.g,d.b)}}let c=new et;c.setAttribute("position",new Ae(a,3)),c.setAttribute("color",new Ae(l,3));let h=new pn({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Wg=new N,gh=new N,Xg=new N,pd=class extends At{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let i=new et;i.setAttribute("position",new Ae([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let r=new pn({fog:!1,toneMapped:!1});this.lightPlane=new Ni(i,r),this.add(this.lightPlane),i=new et,i.setAttribute("position",new Ae([0,0,0,0,0,1],3)),this.targetLine=new Ni(i,r),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Wg.setFromMatrixPosition(this.light.matrixWorld),gh.setFromMatrixPosition(this.light.target.matrixWorld),Xg.subVectors(gh,Wg),this.lightPlane.lookAt(gh),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(gh),this.targetLine.scale.z=Xg.length()}},xh=new N,Kt=new eo,md=class extends li{constructor(e){let t=new et,n=new pn({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],o={};a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4");function a(f,_){l(f),l(_)}function l(f){i.push(0,0,0),r.push(0,0,0),o[f]===void 0&&(o[f]=[]),o[f].push(i.length/3-1)}t.setAttribute("position",new Ae(i,3)),t.setAttribute("color",new Ae(r,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=o,this.update();let c=new Ie(16755200),h=new Ie(16711680),u=new Ie(43775),d=new Ie(16777215),m=new Ie(3355443);this.setColors(c,h,u,d,m)}setColors(e,t,n,i,r){let a=this.geometry.getAttribute("color");return a.setXYZ(0,e.r,e.g,e.b),a.setXYZ(1,e.r,e.g,e.b),a.setXYZ(2,e.r,e.g,e.b),a.setXYZ(3,e.r,e.g,e.b),a.setXYZ(4,e.r,e.g,e.b),a.setXYZ(5,e.r,e.g,e.b),a.setXYZ(6,e.r,e.g,e.b),a.setXYZ(7,e.r,e.g,e.b),a.setXYZ(8,e.r,e.g,e.b),a.setXYZ(9,e.r,e.g,e.b),a.setXYZ(10,e.r,e.g,e.b),a.setXYZ(11,e.r,e.g,e.b),a.setXYZ(12,e.r,e.g,e.b),a.setXYZ(13,e.r,e.g,e.b),a.setXYZ(14,e.r,e.g,e.b),a.setXYZ(15,e.r,e.g,e.b),a.setXYZ(16,e.r,e.g,e.b),a.setXYZ(17,e.r,e.g,e.b),a.setXYZ(18,e.r,e.g,e.b),a.setXYZ(19,e.r,e.g,e.b),a.setXYZ(20,e.r,e.g,e.b),a.setXYZ(21,e.r,e.g,e.b),a.setXYZ(22,e.r,e.g,e.b),a.setXYZ(23,e.r,e.g,e.b),a.setXYZ(24,t.r,t.g,t.b),a.setXYZ(25,t.r,t.g,t.b),a.setXYZ(26,t.r,t.g,t.b),a.setXYZ(27,t.r,t.g,t.b),a.setXYZ(28,t.r,t.g,t.b),a.setXYZ(29,t.r,t.g,t.b),a.setXYZ(30,t.r,t.g,t.b),a.setXYZ(31,t.r,t.g,t.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,i.r,i.g,i.b),a.setXYZ(39,i.r,i.g,i.b),a.setXYZ(40,r.r,r.g,r.b),a.setXYZ(41,r.r,r.g,r.b),a.setXYZ(42,r.r,r.g,r.b),a.setXYZ(43,r.r,r.g,r.b),a.setXYZ(44,r.r,r.g,r.b),a.setXYZ(45,r.r,r.g,r.b),a.setXYZ(46,r.r,r.g,r.b),a.setXYZ(47,r.r,r.g,r.b),a.setXYZ(48,r.r,r.g,r.b),a.setXYZ(49,r.r,r.g,r.b),a.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,n=1,i=1,r,o;if(Kt.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,o=0;else if(this.camera.coordinateSystem===Yn)r=-1,o=1;else if(this.camera.coordinateSystem===Ks)r=0,o=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);Jt("c",t,e,Kt,0,0,r),Jt("t",t,e,Kt,0,0,o),Jt("n1",t,e,Kt,-n,-i,r),Jt("n2",t,e,Kt,n,-i,r),Jt("n3",t,e,Kt,-n,i,r),Jt("n4",t,e,Kt,n,i,r),Jt("f1",t,e,Kt,-n,-i,o),Jt("f2",t,e,Kt,n,-i,o),Jt("f3",t,e,Kt,-n,i,o),Jt("f4",t,e,Kt,n,i,o),Jt("u1",t,e,Kt,n*.7,i*1.1,r),Jt("u2",t,e,Kt,-n*.7,i*1.1,r),Jt("u3",t,e,Kt,0,i*2,r),Jt("cf1",t,e,Kt,-n,0,o),Jt("cf2",t,e,Kt,n,0,o),Jt("cf3",t,e,Kt,0,-i,o),Jt("cf4",t,e,Kt,0,i,o),Jt("cn1",t,e,Kt,-n,0,r),Jt("cn2",t,e,Kt,n,0,r),Jt("cn3",t,e,Kt,0,-i,r),Jt("cn4",t,e,Kt,0,i,r),e.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Jt(s,e,t,n,i,r,o){xh.set(i,r,o).unproject(n);let a=e[s];if(a!==void 0){let l=t.getAttribute("position");for(let c=0,h=a.length;c<h;c++)l.setXYZ(a[c],xh.x,xh.y,xh.z)}}var _h=new Vt,gd=class extends li{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new et;r.setIndex(new ot(n,1)),r.setAttribute("position",new ot(i,3)),super(r,new pn({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&_h.setFromObject(this.object),_h.isEmpty())return;let e=_h.min,t=_h.max,n=this.geometry.attributes.position,i=n.array;i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=e.x,i[4]=t.y,i[5]=t.z,i[6]=e.x,i[7]=e.y,i[8]=t.z,i[9]=t.x,i[10]=e.y,i[11]=t.z,i[12]=t.x,i[13]=t.y,i[14]=e.z,i[15]=e.x,i[16]=t.y,i[17]=e.z,i[18]=e.x,i[19]=e.y,i[20]=e.z,i[21]=t.x,i[22]=e.y,i[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},xd=class extends li{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new et;r.setIndex(new ot(n,1)),r.setAttribute("position",new Ae(i,3)),super(r,new pn({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},_d=class extends Ni{constructor(e,t=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],o=new et;o.setAttribute("position",new Ae(r,3)),o.computeBoundingSphere(),super(o,new pn({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let a=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new et;l.setAttribute("position",new Ae(a,3)),l.computeBoundingSphere(),this.add(new Ft(l,new ai({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},qg=new N,yh,up,yd=class extends At{constructor(e=new N(0,0,1),t=new N(0,0,0),n=1,i=16776960,r=n*.2,o=r*.2){super(),this.type="ArrowHelper",yh===void 0&&(yh=new et,yh.setAttribute("position",new Ae([0,0,0,0,1,0],3)),up=new sa(.5,1,5,1),up.translate(0,-.5,0)),this.position.copy(t),this.line=new Ni(yh,new pn({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Ft(up,new ai({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,o)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{qg.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(qg,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},vd=class extends li{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new et;i.setAttribute("position",new Ae(t,3)),i.setAttribute("color",new Ae(n,3));let r=new pn({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(e,t,n){let i=new Ie,r=this.geometry.attributes.color.array;return i.set(e),i.toArray(r,0),i.toArray(r,3),i.set(t),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Sd=class{constructor(){this.type="ShapePath",this.color=new Ie,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new Ji,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,o){return this.currentPath.bezierCurveTo(e,t,n,i,r,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let h=!1,u=c.length;for(let d=0,m=u-1;d<u;m=d++){let f=c[d],_=c[m];f.y>l.y!=_.y>l.y&&l.x<(_.x-f.x)*(l.y-f.y)/(_.y-f.y)+f.x&&(h=!h)}return h}function t(l,c){let h=c.getCenter(new ae);if(e(h,l))return h;let u=h.y,d=[],m=l.length;for(let f=0;f<m;f++){let _=l[f],p=l[(f+1)%m];if(_.y>u!=p.y>u){let g=_.x+(u-_.y)*(p.x-_.x)/(p.y-_.y);d.push(g)}}return d.length>1&&(d.sort((f,_)=>f-_),h.x=(d[0]+d[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Ce('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let i=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=Zn.area(c);if(h===0)continue;let u=new yc;for(let d=0;d<c.length;d++)u.expandByPoint(c[d]);r.push({subPath:l,points:c,boundingBox:u,interiorPoint:t(c,u),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let u=l-1;u>=0;u--){let d=r[u];if(d.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,d.points)){c.container=d.exclude?d.container:d,h=d.winding,c.winding+=h;break}}i(c.winding)===i(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let o=[],a=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new ji;c.curves=l.subPath.curves,o.push(c),a.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=a.get(l.container);if(!c)continue;let h=new Ji;h.curves=l.subPath.curves,c.holes.push(h)}return o}},ba=class extends $n{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}},Ss=w1();function w1(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function E1(s){Math.abs(s)>65504&&Ce("DataUtils.toHalfFloat(): Value out of range."),s=Qe(s,-65504,65504),Ss.floatView[0]=s;let e=Ss.uint32View[0],t=e>>23&511;return Ss.baseTable[t]+((e&8388607)>>Ss.shiftTable[t])}function T1(s){let e=s>>10;return Ss.uint32View[0]=Ss.mantissaTable[Ss.offsetTable[e]+(s&1023)]+Ss.exponentTable[e],Ss.floatView[0]}var Md=class{static toHalfFloat(e){return E1(e)}static fromHalfFloat(e){return T1(e)}};function A1(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function R1(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function C1(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function Kd(s,e,t,n){let i=I1(n);switch(t){case Gd:return s*e;case uo:return s*e/i.components*i.byteLength;case Aa:return s*e/i.components*i.byteLength;case Is:return s*e*2/i.components*i.byteLength;case Ec:return s*e*2/i.components*i.byteLength;case Vd:return s*e*3/i.components*i.byteLength;case _n:return s*e*4/i.components*i.byteLength;case Tc:return s*e*4/i.components*i.byteLength;case Ra:case Ca:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ia:case Pa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Rc:case Ic:return Math.max(s,16)*Math.max(e,8)/4;case Ac:case Cc:return Math.max(s,8)*Math.max(e,8)/2;case Pc:case Lc:case Nc:case Uc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Dc:case La:case Oc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Bc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case kc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case zc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Xc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case qc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Yc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Zc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Kc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case $c:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Jc:case jc:case Qc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case eu:case tu:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Da:case nu:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function I1(s){switch(s){case Gn:case Fd:return{byteLength:1,components:1};case co:case Bd:case Qn:return{byteLength:2,components:1};case bc:case wc:return{byteLength:2,components:4};case ui:case Mc:case on:return{byteLength:4,components:1};case kd:case zd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var bd=class{static contain(e,t){return A1(e,t)}static cover(e,t){return R1(e,t)}static fill(e){return C1(e)}static getByteLength(e,t,n,i){return Kd(e,t,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function y_(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function P1(s){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,m=s.createBuffer();s.bindBuffer(c,m),s.bufferData(c,h,u),l.onUploadCallback();let f;if(h instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=s.HALF_FLOAT;else if(h instanceof Uint16Array)f=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=s.SHORT;else if(h instanceof Uint32Array)f=s.UNSIGNED_INT;else if(h instanceof Int32Array)f=s.INT;else if(h instanceof Int8Array)f=s.BYTE;else if(h instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,u);else{d.sort(i);let m=0;for(let f=1;f<d.length;f++){let _=d[m],p=d[f];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++m,d[m]=p)}d.length=m+1;for(let f=0,_=d.length;f<_;f++){let p=d[f];s.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var L1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,D1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,N1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,U1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,O1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,F1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,B1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,k1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,z1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,G1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,V1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,H1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,W1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,X1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,q1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Y1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Z1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,K1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,J1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,j1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Q1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,eS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,tS=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,nS=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,iS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,oS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,aS="gl_FragColor = linearToOutputTexel( gl_FragColor );",lS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,uS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,hS=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,dS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,pS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_S=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,yS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,SS=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,MS=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,bS=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,wS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ES=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,TS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,AS=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,RS=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,CS=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,IS=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,PS=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,LS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,DS=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,NS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,US=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,OS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,FS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,BS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,GS=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,VS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,HS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,WS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,XS=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,YS=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ZS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,KS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,$S=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,JS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,QS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,eM=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,tM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,iM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,oM=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,aM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,pM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,mM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,gM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,xM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_M=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,yM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vM=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,SM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,MM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wM=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,EM=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,TM=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,AM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,RM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,CM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,IM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,PM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,LM=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,NM=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,UM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,OM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,BM=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,kM=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,zM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,GM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,VM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HM=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,WM=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,XM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,qM=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,YM=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ZM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,KM=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,$M=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,JM=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,jM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,QM=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,eb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,nb=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ib=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ob=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ab=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,cb=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ub=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,at={alphahash_fragment:L1,alphahash_pars_fragment:D1,alphamap_fragment:N1,alphamap_pars_fragment:U1,alphatest_fragment:O1,alphatest_pars_fragment:F1,aomap_fragment:B1,aomap_pars_fragment:k1,batching_pars_vertex:z1,batching_vertex:G1,begin_vertex:V1,beginnormal_vertex:H1,bsdfs:W1,iridescence_fragment:X1,bumpmap_pars_fragment:q1,clipping_planes_fragment:Y1,clipping_planes_pars_fragment:Z1,clipping_planes_pars_vertex:K1,clipping_planes_vertex:$1,color_fragment:J1,color_pars_fragment:j1,color_pars_vertex:Q1,color_vertex:eS,common:tS,defaultnormal_vertex:nS,displacementmap_pars_vertex:iS,displacementmap_vertex:sS,emissivemap_fragment:rS,emissivemap_pars_fragment:oS,colorspace_fragment:aS,colorspace_pars_fragment:lS,envmap_fragment:cS,envmap_common_pars_fragment:uS,envmap_pars_fragment:hS,envmap_pars_vertex:dS,envmap_physical_pars_fragment:bS,envmap_vertex:fS,fog_vertex:pS,fog_pars_vertex:mS,fog_fragment:gS,fog_pars_fragment:xS,gradientmap_pars_fragment:_S,lightmap_pars_fragment:yS,lights_lambert_fragment:vS,lights_lambert_pars_fragment:SS,lights_pars_begin:MS,lights_toon_fragment:wS,lights_toon_pars_fragment:ES,lights_phong_fragment:TS,lights_phong_pars_fragment:AS,lights_physical_fragment:RS,lights_physical_pars_fragment:CS,lights_fragment_begin:IS,lights_fragment_maps:PS,lights_fragment_end:LS,lightprobes_pars_fragment:DS,logdepthbuf_fragment:NS,logdepthbuf_pars_fragment:US,logdepthbuf_pars_vertex:OS,logdepthbuf_vertex:FS,map_fragment:BS,map_pars_fragment:kS,map_particle_fragment:zS,map_particle_pars_fragment:GS,metalnessmap_fragment:VS,metalnessmap_pars_fragment:HS,morphinstance_vertex:WS,morphcolor_vertex:XS,morphnormal_vertex:qS,morphtarget_pars_vertex:YS,morphtarget_vertex:ZS,normal_fragment_begin:KS,normal_fragment_maps:$S,normal_pars_fragment:JS,normal_pars_vertex:jS,normal_vertex:QS,normalmap_pars_fragment:eM,clearcoat_normal_fragment_begin:tM,clearcoat_normal_fragment_maps:nM,clearcoat_pars_fragment:iM,iridescence_pars_fragment:sM,opaque_fragment:rM,packing:oM,premultiplied_alpha_fragment:aM,project_vertex:lM,dithering_fragment:cM,dithering_pars_fragment:uM,roughnessmap_fragment:hM,roughnessmap_pars_fragment:dM,shadowmap_pars_fragment:fM,shadowmap_pars_vertex:pM,shadowmap_vertex:mM,shadowmask_pars_fragment:gM,skinbase_vertex:xM,skinning_pars_vertex:_M,skinning_vertex:yM,skinnormal_vertex:vM,specularmap_fragment:SM,specularmap_pars_fragment:MM,tonemapping_fragment:bM,tonemapping_pars_fragment:wM,transmission_fragment:EM,transmission_pars_fragment:TM,uv_pars_fragment:AM,uv_pars_vertex:RM,uv_vertex:CM,worldpos_vertex:IM,background_vert:PM,background_frag:LM,backgroundCube_vert:DM,backgroundCube_frag:NM,cube_vert:UM,cube_frag:OM,depth_vert:FM,depth_frag:BM,distance_vert:kM,distance_frag:zM,equirect_vert:GM,equirect_frag:VM,linedashed_vert:HM,linedashed_frag:WM,meshbasic_vert:XM,meshbasic_frag:qM,meshlambert_vert:YM,meshlambert_frag:ZM,meshmatcap_vert:KM,meshmatcap_frag:$M,meshnormal_vert:JM,meshnormal_frag:jM,meshphong_vert:QM,meshphong_frag:eb,meshphysical_vert:tb,meshphysical_frag:nb,meshtoon_vert:ib,meshtoon_frag:sb,points_vert:rb,points_frag:ob,shadow_vert:ab,shadow_frag:lb,sprite_vert:cb,sprite_frag:ub},Ua=class extends fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new er(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new ci(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:ho(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:or});r.uniforms.tEquirect.value=t;let o=new Ft(i,r),a=t.minFilter;return t.minFilter===jn&&(t.minFilter=Ot),new no(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},jd=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new no(1,10,null),this._boxMesh=new Ft(new ci(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===yi||e.mapping===ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qx(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jx(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Qd(s,e,t){return new Ua(s,{minFilter:jn,generateMipmaps:e,type:Qn,colorSpace:Yo,depthBuffer:t})}function Oa(s,e,t){return new vn({name:s,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:mn,blending:or,depthTest:!1,depthWrite:!1})}function jx(s){return Oa(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Qx(s){return Oa(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var hb=256,e_=256,db=512,_m=class{constructor(e){this._cubeMapGenerator=new jd(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(ru(6/r),16),hb),a=Math.min(2*o,e_),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Qd(o,!1,!1),n.texture.minFilter=Ot);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=fb());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===yi||e.mapping===ns?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ru(i),e_),db);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Qd(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function fb(){return Oa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ee={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Nn={basic:{uniforms:Dn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:Dn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:Dn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:Dn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:Dn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ie(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:Dn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:Dn([Ee.points,Ee.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:Dn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:Dn([Ee.common,Ee.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:Dn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:Dn([Ee.sprite,Ee.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:Dn([Ee.common,Ee.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:Dn([Ee.lights,Ee.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Nn.physical={uniforms:Dn([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var $d={r:0,b:0,g:0},pb=new qe,v_=new st;v_.set(-1,0,0,0,1,0,0,0,1);function mb(s,e,t,n,i,r){let o=new Ie(0),a=i===!0?0:1,l,c,h=null,u=0,d=null,m=new WeakMap,f=null;function _(A){let T=A.isScene===!0?A.background:null;if(T&&T.isTexture){let M=T.mapping;(M===yi||M===ns||M===oo||M===ao)&&A.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=p(A):T=e.get(T)}return T}function p(A){let T=A.background,M=m.get(A);M===void 0&&(M={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){M.texture.removeEventListener("dispose",M.onTextureDispose),M.texture=null,M.renderTarget.dispose(),M.renderTarget=null}},m.set(A,M));let w=A.backgroundBlurriness;if(M.texture!==T||M.version!==T.pmremVersion||M.blurriness!==w){let D=T.image;if(!(D&&(T.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;f===null&&(f=new _m(s)),M.renderTarget=f.fromTexture(T,w,M.renderTarget),M.texture!==T&&(M.texture!==null&&M.texture.removeEventListener("dispose",M.onTextureDispose),T.addEventListener("dispose",M.onTextureDispose),M.texture=T),M.version=T.pmremVersion,M.blurriness=w}return M.renderTarget.texture}function g(A){let T=!1,M=_(A);M===null?b(o,a):M&&M.isColor&&(b(M,1),T=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(A,T){let M=_(T);M&&M.isCubeTexture?(c===void 0&&(c=new Ft(new ci(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:ho(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,D,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(pb.makeRotationFromEuler(T.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(v_),c.material.toneMapped=dt.getTransfer(M.colorSpace)!==Ct,(h!==M||u!==M.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,d=s.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ft(new qr(2,2),new vn({name:"BackgroundMaterial",uniforms:ho(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:Cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=dt.getTransfer(M.colorSpace)!==Ct,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,d=s.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function b(A,T){A.getRGB($d,dm(s)),t.buffers.color.setClear($d.r,$d.g,$d.b,T,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return o},setClearColor:function(A,T=1){o.set(A),a=T,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,b(o,a)},render:g,addToRenderList:v,dispose:S}}function gb(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(B,F,k,X,$){let te=!1,J=u(B,X,k,F);r!==J&&(r=J,c(r.object)),te=m(B,X,k,$),te&&f(B,X,k,$),$!==null&&e.update($,s.ELEMENT_ARRAY_BUFFER),(te||o)&&(o=!1,S(B,F,k,X),$!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return s.createVertexArray()}function c(B){return s.bindVertexArray(B)}function h(B){return s.deleteVertexArray(B)}function u(B,F,k,X){let $=X.wireframe===!0,te=n[F.id];te===void 0&&(te={},n[F.id]=te);let J=B.isInstancedMesh===!0?B.id:0,le=te[J];le===void 0&&(le={},te[J]=le);let ne=le[k.id];ne===void 0&&(ne={},le[k.id]=ne);let oe=ne[$];return oe===void 0&&(oe=d(l()),ne[$]=oe),oe}function d(B){let F=[],k=[],X=[];for(let $=0;$<t;$++)F[$]=0,k[$]=0,X[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:k,attributeDivisors:X,object:B,attributes:{},index:null}}function m(B,F,k,X){let $=r.attributes,te=F.attributes,J=0,le=k.getAttributes();for(let ne in le)if(le[ne].location>=0){let Me=$[ne],Ne=te[ne];if(Ne===void 0&&(ne==="instanceMatrix"&&B.instanceMatrix&&(Ne=B.instanceMatrix),ne==="instanceColor"&&B.instanceColor&&(Ne=B.instanceColor)),Me===void 0||Me.attribute!==Ne||Ne&&Me.data!==Ne.data)return!0;J++}return r.attributesNum!==J||r.index!==X}function f(B,F,k,X){let $={},te=F.attributes,J=0,le=k.getAttributes();for(let ne in le)if(le[ne].location>=0){let Me=te[ne];Me===void 0&&(ne==="instanceMatrix"&&B.instanceMatrix&&(Me=B.instanceMatrix),ne==="instanceColor"&&B.instanceColor&&(Me=B.instanceColor));let Ne={};Ne.attribute=Me,Me&&Me.data&&(Ne.data=Me.data),$[ne]=Ne,J++}r.attributes=$,r.attributesNum=J,r.index=X}function _(){let B=r.newAttributes;for(let F=0,k=B.length;F<k;F++)B[F]=0}function p(B){g(B,0)}function g(B,F){let k=r.newAttributes,X=r.enabledAttributes,$=r.attributeDivisors;k[B]=1,X[B]===0&&(s.enableVertexAttribArray(B),X[B]=1),$[B]!==F&&(s.vertexAttribDivisor(B,F),$[B]=F)}function v(){let B=r.newAttributes,F=r.enabledAttributes;for(let k=0,X=F.length;k<X;k++)F[k]!==B[k]&&(s.disableVertexAttribArray(k),F[k]=0)}function b(B,F,k,X,$,te,J){J===!0?s.vertexAttribIPointer(B,F,k,$,te):s.vertexAttribPointer(B,F,k,X,$,te)}function S(B,F,k,X){_();let $=X.attributes,te=k.getAttributes(),J=F.defaultAttributeValues;for(let le in te){let ne=te[le];if(ne.location>=0){let oe=$[le];if(oe===void 0&&(le==="instanceMatrix"&&B.instanceMatrix&&(oe=B.instanceMatrix),le==="instanceColor"&&B.instanceColor&&(oe=B.instanceColor)),oe!==void 0){let Me=oe.normalized,Ne=oe.itemSize,je=e.get(oe);if(je===void 0)continue;let ce=je.buffer,Te=je.type,Ue=je.bytesPerElement,Xe=Te===s.INT||Te===s.UNSIGNED_INT||oe.gpuType===Mc;if(oe.isInterleavedBufferAttribute){let Re=oe.data,We=Re.isInterleavedBuffer===!0?Re.stride:Re.itemSize,Nt=oe.offset;if(Re.isInstancedInterleavedBuffer||Re.isInstancedBufferAttribute){for(let Ze=0;Ze<ne.locationSize;Ze++)g(ne.location+Ze,Re.meshPerAttribute);B.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Re.meshPerAttribute*Re.count)}else for(let Ze=0;Ze<ne.locationSize;Ze++)p(ne.location+Ze);s.bindBuffer(s.ARRAY_BUFFER,ce);for(let Ze=0;Ze<ne.locationSize;Ze++)b(ne.location+Ze,Ne/ne.locationSize,Te,Me,We*Ue,(Nt+Ne/ne.locationSize*Ze)*Ue,Xe)}else{if(oe.isInstancedBufferAttribute){for(let Re=0;Re<ne.locationSize;Re++)g(ne.location+Re,oe.meshPerAttribute);B.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Re=0;Re<ne.locationSize;Re++)p(ne.location+Re);s.bindBuffer(s.ARRAY_BUFFER,ce);for(let Re=0;Re<ne.locationSize;Re++)b(ne.location+Re,Ne/ne.locationSize,Te,Me,Ne*Ue,Ne/ne.locationSize*Re*Ue,Xe)}}else if(J!==void 0){let Me=J[le];if(Me!==void 0)switch(Me.length){case 2:s.vertexAttrib2fv(ne.location,Me);break;case 3:s.vertexAttrib3fv(ne.location,Me);break;case 4:s.vertexAttrib4fv(ne.location,Me);break;default:s.vertexAttrib1fv(ne.location,Me)}}}}v()}function A(){D();for(let B in n){let F=n[B];for(let k in F){let X=F[k];for(let $ in X){let te=X[$];for(let J in te)h(te[J].object),delete te[J];delete X[$]}}delete n[B]}}function T(B){if(n[B.id]===void 0)return;let F=n[B.id];for(let k in F){let X=F[k];for(let $ in X){let te=X[$];for(let J in te)h(te[J].object),delete te[J];delete X[$]}}delete n[B.id]}function M(B){for(let F in n){let k=n[F];for(let X in k){let $=k[X];if($[B.id]===void 0)continue;let te=$[B.id];for(let J in te)h(te[J].object),delete te[J];delete $[B.id]}}}function w(B){for(let F in n){let k=n[F],X=B.isInstancedMesh===!0?B.id:0,$=k[X];if($!==void 0){for(let te in $){let J=$[te];for(let le in J)h(J[le].object),delete J[le];delete $[te]}delete k[X],Object.keys(k).length===0&&delete n[F]}}}function D(){C(),o=!0,r!==i&&(r=i,c(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:D,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:M,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function xb(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let m=0;m<h;m++)d+=c[m];t.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function _b(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(M){return!(M!==_n&&n.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let w=M===Qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==Gn&&M!==on&&!w&&n.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ce("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:f,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:S,maxSamples:A,samples:T}}function yb(s){let e=this,t=null,n=0,i=!1,r=!1,o=new qn,a=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||n!==0||i;return i=d,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,m){let f=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,g=s.get(u);if(!i||f===null||f.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,b=v*4,S=g.clippingState||null;l.value=S,S=h(f,d,b,m);for(let A=0;A!==b;++A)S[A]=t[A];g.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,m,f){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=l.value,f!==!0||p===null){let g=m+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let b=0,S=m;b!==_;++b,S+=4)o.copy(u[b]).applyMatrix4(v,a),o.normal.toArray(p,S),p[S+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}var t_=256,vb=3,Sb=20,S_=256,M_=16,Mb=3,bb=new N,wb=new Ie,lu=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jd(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=bb}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,m=l.autoClearDepth,f=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(wb));let p=new no(n,i,h);return p.position.copy(a),p.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=m,l.autoClearStencil=f,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(t_,ru(e))}_fromTexture(e,t){e.mapping===yi||e.mapping===ns?this._setSize(e.image.length===0?t_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Qd(e,!1,!1),n=Math.log2(e)-vb;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Qd(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Eb(),this._integrationMaterial=Tb());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/M_);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-Mb)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(S_*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ab());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Eb(){return Oa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${S_}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Tb(){return Oa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:M_}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ab(){return Oa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sb}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Rb(s){let e=new WeakMap,t=new WeakMap,n=null;function i(d,m=!1){return d==null?null:m?o(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===oo||m===ao)if(e.has(d)){let f=e.get(d).texture;return a(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let _=new Ua(f.height);return _.fromEquirectangularTexture(s,d),e.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,f=m===oo||m===ao,_=m===yi||m===ns;if(f||_){let p=t.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new lu(s)),p=f?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let v=d.image;return f&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new lu(s)),p=f?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function a(d,m){return m===oo?d.mapping=yi:m===ao&&(d.mapping=ns),d}function l(d){let m=0,f=6;for(let _=0;_<f;_++)d[_]!==void 0&&m++;return m===f}function c(d){let m=d.target;m.removeEventListener("dispose",c);let f=e.get(m);f!==void 0&&(e.delete(m),f.dispose())}function h(d){let m=d.target;m.removeEventListener("dispose",h);let f=t.get(m);f!==void 0&&(t.delete(m),f.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function Cb(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&rn("WebGLRenderer: "+n+" extension not supported."),i}}}function Ib(s,e,t,n){let i={},r=new WeakMap,o=new FinalizationRegistry(f=>delete i[f]);function a(f){l(f.target)}function l(f){f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",a),delete i[f.id],o.unregister(f);let _=r.get(f);_&&(e.remove(_),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function c(f,_){return i[_.id]!==void 0||(_.addEventListener("dispose",a),i[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function h(f){let _=f.attributes;for(let p in _)e.update(_[p],s.ARRAY_BUFFER)}function u(f){let _=f.index,p=f.attributes.position,g=0;if(p===void 0)return;let v=_!==null?_.count:p.count-1,b=p.count>=65535?zr:kr,S=new b(Math.ceil(v/3)*6,1),A=S.array;if(_!==null){let M=_.array;g=_.version;for(let w=0,D=0;w<v;w+=3){let C=M[w+0],B=M[w+1],F=M[w+2];A[D++]=C,A[D++]=B,A[D++]=B,A[D++]=F,A[D++]=F,A[D++]=C}}else{g=p.version;for(let M=0,w=0;M<v;M+=3){let D=M+0,C=M+1,B=M+2;A[w++]=D,A[w++]=C,A[w++]=C,A[w++]=B,A[w++]=B,A[w++]=D}}S.version=g;let T=r.get(f);T&&e.remove(T),r.set(f,S)}function d(f){let _=r.get(f);if(_){let p=f.index;p!==null&&_.version<p.version&&u(f)}else u(f);return r.get(f)}function m(){for(let f in i){let _=i[f].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:m}}function Pb(s,e,t){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*o),t.update(d,n,1)}function c(u,d,m){m!==0&&(s.drawElementsInstanced(n,d,r,u*o,m),t.update(d,n,m))}function h(u,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,m);let _=0;for(let p=0;p<m;p++)_+=d[p];t.update(_,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Lb(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:ze("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Db(s,e,t){let n=new WeakMap,i=new rt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let D=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;m===!0&&(b=1),f===!0&&(b=2),_===!0&&(b=3);let S=a.attributes.position.count*b,A=1;S>e.maxTextureSize&&(A=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let T=new Float32Array(S*A*4*u),M=new Ur(T,S,A,u);M.type=on,M.needsUpdate=!0;let w=b*4;for(let C=0;C<u;C++){let B=p[C],F=g[C],k=v[C],X=S*A*4*C;for(let $=0;$<B.count;$++){let te=$*w;m===!0&&(i.fromBufferAttribute(B,$),T[X+te+0]=i.x,T[X+te+1]=i.y,T[X+te+2]=i.z,T[X+te+3]=0),f===!0&&(i.fromBufferAttribute(F,$),T[X+te+4]=i.x,T[X+te+5]=i.y,T[X+te+6]=i.z,T[X+te+7]=0),_===!0&&(i.fromBufferAttribute(k,$),T[X+te+8]=i.x,T[X+te+9]=i.y,T[X+te+10]=i.z,T[X+te+11]=k.itemSize===4?i.w:1)}}d={count:u,texture:M,size:new ae(S,A)},n.set(a,d),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];let f=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(s,"morphTargetBaseInfluence",f),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Nb(s,e,t,n,i){let r=new WeakMap;function o(c){let h=i.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Ub={[Id]:"LINEAR_TONE_MAPPING",[Pd]:"REINHARD_TONE_MAPPING",[Ld]:"CINEON_TONE_MAPPING",[Dd]:"ACES_FILMIC_TONE_MAPPING",[Ud]:"AGX_TONE_MAPPING",[Od]:"NEUTRAL_TONE_MAPPING",[Nd]:"CUSTOM_TONE_MAPPING"};function Ob(s,e,t,n,i,r){let o=new fn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new et;h.setAttribute("position",new Ae([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ae([0,2,0,0,2,0],2));let u=new da({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Ft(h,u),m=new Ts(-1,1,1,-1,0,1),f=null,_=null,p=!1,g,v=null,b=[],S=!1,A=performance.now();this.setSize=function(T,M){o.setSize(T,M),a!==null&&a.setSize(T,M),l!==null&&l.setSize(T,M);for(let w=0;w<b.length;w++){let D=b[w];D.setSize&&D.setSize(T,M)}},this.setEffects=function(T){b=T,S=b.length>0&&b[0].isRenderPass===!0;let M=o.width,w=o.height;b.length>0&&a===null&&(a=new fn(M,w,{type:Qn,depthBuffer:!1,stencilBuffer:!1}),l=new fn(M,w,{type:Qn,depthBuffer:!1,stencilBuffer:!1}));let D=i===!0&&b.some(C=>C.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&c===null&&(c=new $i(M,w),r===!0&&(c.format=Fi,c.type=cr)),o.dispose(),o.depthTexture=D?c:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let C=0;C<b.length;C++){let B=b[C];B.setSize&&B.setSize(M,w),D&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(T,M){if(p||T.toneMapping===Oi&&b.length===0)return!1;if(v=M,M!==null){let w=M.width,D=M.height;(o.width!==w||o.height!==D)&&this.setSize(w,D)}return S===!1&&T.setRenderTarget(o),g=T.toneMapping,T.toneMapping=Oi,!0},this.hasRenderPass=function(){return S},this.end=function(T){T.toneMapping=g,p=!0;let M=performance.now(),w=(M-A)/1e3;A=M;let D=o,C=a;for(let B=0;B<b.length;B++){let F=b[B];F.enabled!==!1&&(F.render(T,C,D,w),F.needsSwap!==!1&&(D=C,C=C===a?l:a))}if(f!==T.outputColorSpace||_!==T.toneMapping){f=T.outputColorSpace,_=T.toneMapping,u.defines={},dt.getTransfer(f)===Ct&&(u.defines.SRGB_TRANSFER="");let B=Ub[_];B&&(u.defines[B]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=D.texture,T.setRenderTarget(v),T.render(d,m),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var b_=new $t,w_=new $i(1,1),E_=new na(1),T_=new Ur,A_=new Or,R_=new er,n_=[],i_=[],s_=new Float32Array(16),r_=new Float32Array(9),o_=new Float32Array(4);function Fa(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=n_[i];if(r===void 0&&(r=new Float32Array(i),n_[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function ln(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function cn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ef(s,e){let t=i_[e];t===void 0&&(t=new Int32Array(e),i_[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Fb(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Bb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;s.uniform2fv(this.addr,e),cn(t,e)}}function kb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;s.uniform3fv(this.addr,e),cn(t,e)}}function zb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;s.uniform4fv(this.addr,e),cn(t,e)}}function Gb(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;o_.set(n),s.uniformMatrix2fv(this.addr,!1,o_),cn(t,n)}}function Vb(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;r_.set(n),s.uniformMatrix3fv(this.addr,!1,r_),cn(t,n)}}function Hb(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;s_.set(n),s.uniformMatrix4fv(this.addr,!1,s_),cn(t,n)}}function Wb(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Xb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;s.uniform2iv(this.addr,e),cn(t,e)}}function qb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;s.uniform3iv(this.addr,e),cn(t,e)}}function Yb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;s.uniform4iv(this.addr,e),cn(t,e)}}function Zb(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Kb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;s.uniform2uiv(this.addr,e),cn(t,e)}}function $b(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;s.uniform3uiv(this.addr,e),cn(t,e)}}function Jb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;s.uniform4uiv(this.addr,e),cn(t,e)}}function tf(s){return s.version===0&&(s.compareFunction=qd,s.needsUpdate=!0),s}function jb(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=tf(w_):r=b_,t.setTexture2D(e||r,i)}function Qb(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||A_,i)}function ew(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=tf(E_):r=R_,t.setTextureCube(e||r,i)}function tw(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||T_,i)}function nw(s){switch(s){case 5126:return Fb;case 35664:return Bb;case 35665:return kb;case 35666:return zb;case 35674:return Gb;case 35675:return Vb;case 35676:return Hb;case 5124:case 35670:return Wb;case 35667:case 35671:return Xb;case 35668:case 35672:return qb;case 35669:case 35673:return Yb;case 5125:return Zb;case 36294:return Kb;case 36295:return $b;case 36296:return Jb;case 35678:case 36198:case 36298:case 36306:case 35682:return jb;case 35679:case 36299:case 36307:return Qb;case 35680:case 36300:case 36308:case 36293:return ew;case 36289:case 36303:case 36311:case 36292:return tw}}function iw(s,e){s.uniform1fv(this.addr,e)}function sw(s,e){let t=Fa(e,this.size,2);s.uniform2fv(this.addr,t)}function rw(s,e){let t=Fa(e,this.size,3);s.uniform3fv(this.addr,t)}function ow(s,e){let t=Fa(e,this.size,4);s.uniform4fv(this.addr,t)}function aw(s,e){let t=Fa(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function lw(s,e){let t=Fa(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function cw(s,e){let t=Fa(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function uw(s,e){s.uniform1iv(this.addr,e)}function hw(s,e){s.uniform2iv(this.addr,e)}function dw(s,e){s.uniform3iv(this.addr,e)}function fw(s,e){s.uniform4iv(this.addr,e)}function pw(s,e){s.uniform1uiv(this.addr,e)}function mw(s,e){s.uniform2uiv(this.addr,e)}function gw(s,e){s.uniform3uiv(this.addr,e)}function xw(s,e){s.uniform4uiv(this.addr,e)}function _w(s,e,t){let n=this.cache,i=e.length,r=ef(t,i);ln(n,r)||(s.uniform1iv(this.addr,r),cn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=tf(w_):o=b_;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function yw(s,e,t){let n=this.cache,i=e.length,r=ef(t,i);ln(n,r)||(s.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||A_,r[o])}function vw(s,e,t){let n=this.cache,i=e.length,r=ef(t,i);ln(n,r)||(s.uniform1iv(this.addr,r),cn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=tf(E_):o=R_;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function Sw(s,e,t){let n=this.cache,i=e.length,r=ef(t,i);ln(n,r)||(s.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||T_,r[o])}function Mw(s){switch(s){case 5126:return iw;case 35664:return sw;case 35665:return rw;case 35666:return ow;case 35674:return aw;case 35675:return lw;case 35676:return cw;case 5124:case 35670:return uw;case 35667:case 35671:return hw;case 35668:case 35672:return dw;case 35669:case 35673:return fw;case 5125:return pw;case 36294:return mw;case 36295:return gw;case 36296:return xw;case 35678:case 36198:case 36298:case 36306:case 35682:return _w;case 35679:case 36299:case 36307:return yw;case 35680:case 36300:case 36308:case 36293:return vw;case 36289:case 36303:case 36311:case 36292:return Sw}}var ym=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=nw(t.type)}},vm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Mw(t.type)}},Sm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},gm=/(\w+)(\])?(\[|\.)?/g;function a_(s,e){s.seq.push(e),s.map[e.id]=e}function bw(s,e,t){let n=s.name,i=n.length;for(gm.lastIndex=0;;){let r=gm.exec(n),o=gm.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){a_(t,c===void 0?new ym(a,s,e):new vm(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Sm(a),a_(t,u)),t=u}}}var Na=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);bw(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function l_(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var ww=37297,Ew=0;function Tw(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var c_=new st;function Aw(s){dt._getMatrix(c_,dt.workingColorSpace,s);let e=`mat3( ${c_.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(s)){case Zo:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return Ce("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function u_(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Tw(s.getShaderSource(e),a)}else return r}function Rw(s,e){let t=Aw(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Cw={[Id]:"Linear",[Pd]:"Reinhard",[Ld]:"Cineon",[Dd]:"ACESFilmic",[Ud]:"AgX",[Od]:"Neutral",[Nd]:"Custom"};function Iw(s,e){let t=Cw[e];return t===void 0?(Ce("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jd=new N;function Pw(){dt.getLuminanceCoefficients(Jd);let s=Jd.x.toFixed(4),e=Jd.y.toFixed(4),t=Jd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lw(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(au).join(`
`)}function Dw(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Nw(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function au(s){return s!==""}function h_(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function d_(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Uw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mm(s){return s.replace(Uw,Ow)}function Ow(s,e){let t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Mm(t)}var Fw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function f_(s){return s.replace(Fw,Bw)}function Bw(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function p_(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var kw={[wa]:"SHADOWMAP_TYPE_PCF",[so]:"SHADOWMAP_TYPE_VSM"};function zw(s){return kw[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Gw={[ns]:"ENVMAP_MODE_REFRACTION"};function Vw(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Gw[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Hw={[Ea]:"ENVMAP_BLENDING_MULTIPLY",[Wp]:"ENVMAP_BLENDING_MIX",[Xp]:"ENVMAP_BLENDING_ADD"};function Ww(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Hw[s.combine]||"ENVMAP_BLENDING_NONE"}function Xw(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=zw(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Vw(t),u=Ww(t),d=Lw(t),m=Dw(r),f=i.createProgram(),_,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(au).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(au).join(`
`),p.length>0&&(p+=`
`)):(_=[p_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(au).join(`
`),p=[p_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Oi?"#define TONE_MAPPING":"",t.toneMapping!==Oi?at.tonemapping_pars_fragment:"",t.toneMapping!==Oi?Iw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,Rw("linearToOutputTexel",t.outputColorSpace),Pw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(au).join(`
`)),o=Mm(o),o=h_(o,t),o=d_(o,t),a=Mm(a),a=h_(a,t),a=d_(a,t),o=f_(o),a=f_(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===Yd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=g+_+o,b=g+p+a,S=l_(i,i.VERTEX_SHADER,v),A=l_(i,i.FRAGMENT_SHADER,b);i.attachShader(f,S),i.attachShader(f,A),t.index0AttributeName!==void 0?i.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(f,0,"position"),i.linkProgram(f);function T(C){if(s.debug.checkShaderErrors){let B=i.getProgramInfoLog(f)||"",F=i.getShaderInfoLog(S)||"",k=i.getShaderInfoLog(A)||"",X=B.trim(),$=F.trim(),te=k.trim(),J=!0,le=!0;if(i.getProgramParameter(f,i.LINK_STATUS)===!1)if(J=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,f,S,A);else{let ne=u_(i,S,"vertex"),oe=u_(i,A,"fragment");ze("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(f,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+X+`
`+ne+`
`+oe)}else X!==""?Ce("WebGLProgram: Program Info Log:",X):($===""||te==="")&&(le=!1);le&&(C.diagnostics={runnable:J,programLog:X,vertexShader:{log:$,prefix:_},fragmentShader:{log:te,prefix:p}})}i.deleteShader(S),i.deleteShader(A),M=new Na(i,f),w=Nw(i,f)}let M;this.getUniforms=function(){return M===void 0&&T(this),M};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(f,ww)),D},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ew++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=S,this.fragmentShader=A,this}var qw=0,bm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wm(e),t.set(e,n)),n}},wm=class{constructor(e){this.id=qw++,this.code=e,this.usedTimes=0}};function Yw(s){return s===Is||s===La||s===Da}function Zw(s,e,t,n,i,r){let o=new Fr,a=new bm,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M){return l.add(M),M===0?"uv":`uv${M}`}function f(M,w,D,C,B,F){let k=C.fog,X=B.geometry,$=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?C.environment:null,te=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,J=e.get(M.envMap||$,te),le=d[M.type],ne=n.precision;M.precision!==null&&(ne=n.getMaxPrecision(M.precision),ne!==M.precision&&Ce("WebGLProgram.getParameters:",M.precision,"not supported, using",ne,"instead."));let oe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Me=oe!==void 0?oe.length:0,Ne=0;X.morphAttributes.position!==void 0&&(Ne=1),X.morphAttributes.normal!==void 0&&(Ne=2),X.morphAttributes.color!==void 0&&(Ne=3);let je,ce,Te,Ue;if(le){let xe=Nn[le];je=xe.vertexShader,ce=xe.fragmentShader}else{je=M.vertexShader,ce=M.fragmentShader;let xe=a.getVertexShaderStage(M),$e=a.getFragmentShaderStage(M);a.update(M,xe,$e),Te=xe.id,Ue=$e.id}let Xe=s.getRenderTarget(),Re=s.state.buffers.depth.getReversed(),We=B.isInstancedMesh===!0,Nt=B.isBatchedMesh===!0,Ze=!!M.map,Je=!!M.matcap,_t=!!J,he=_t&&J.isPMREMTexture===!0,ye=!!M.aoMap,_e=!!M.lightMap,Oe=!!M.bumpMap&&M.wireframe===!1,ve=!!M.normalMap,it=!!M.displacementMap,He=!!M.emissiveMap,lt=!!M.metalnessMap,ct=!!M.roughnessMap,bt=M.anisotropy>0,Z=M.clearcoat>0,Tt=M.diffuseRoughness>0,ut=M.dispersion>0,Ut=M.retroreflectivity>0,Se=M.iridescence>0,Xt=M.sheen>0,Ke=M.transmission>0,H=bt&&!!M.anisotropyMap,y=Z&&!!M.clearcoatMap,x=Z&&!!M.clearcoatNormalMap,E=Z&&!!M.clearcoatRoughnessMap,P=Tt&&!!M.diffuseRoughnessMap,R=Se&&!!M.iridescenceMap,W=Se&&!!M.iridescenceThicknessMap,V=Xt&&!!M.sheenColorMap,G=Xt&&!!M.sheenRoughnessMap,z=!!M.specularMap,ee=!!M.specularColorMap,q=!!M.specularIntensityMap,L=Ke&&!!M.transmissionMap,Y=Ke&&!!M.thicknessMap,ie=!!M.gradientMap,re=!!M.alphaMap,pe=M.alphaTest>0,fe=!!M.alphaHash,Le=!!M.extensions,de=Oi;M.toneMapped&&(Xe===null||Xe.isXRRenderTarget===!0)&&(de=s.toneMapping);let ke=he?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,Pe={shaderID:le,shaderType:M.type,shaderName:M.name,vertexShader:je,fragmentShader:ce,defines:M.defines,customVertexShaderID:Te,customFragmentShaderID:Ue,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:ne,batching:Nt,batchingColor:Nt&&B._colorsTexture!==null,instancing:We,instancingColor:We&&B.instanceColor!==null,instancingMorph:We&&B.morphTexture!==null,outputColorSpace:Xe===null?s.outputColorSpace:Xe.isXRRenderTarget===!0?Xe.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Ze,matcap:Je,envMap:_t,envMapMode:_t&&J.mapping,envMapPMREM:he,envMapMaxLod:he?ke.length-1:null,envMapSize:he?ke[0].width:null,aoMap:ye,lightMap:_e,bumpMap:Oe,normalMap:ve,displacementMap:it,emissiveMap:He,normalMapObjectSpace:ve&&M.normalMapType===em,normalMapTangentSpace:ve&&M.normalMapType===is,packedNormalMap:ve&&M.normalMapType===is&&Yw(M.normalMap.format),metalnessMap:lt,roughnessMap:ct,anisotropy:bt,anisotropyMap:H,clearcoat:Z,clearcoatMap:y,clearcoatNormalMap:x,clearcoatRoughnessMap:E,diffuseRoughness:Tt,diffuseRoughnessMap:P,dispersion:ut,retroreflection:Ut,iridescence:Se,iridescenceMap:R,iridescenceThicknessMap:W,sheen:Xt,sheenColorMap:V,sheenRoughnessMap:G,specularMap:z,specularColorMap:ee,specularIntensityMap:q,transmission:Ke,transmissionMap:L,thicknessMap:Y,gradientMap:ie,opaque:M.transparent===!1&&M.blending===ro&&M.alphaToCoverage===!1,alphaMap:re,alphaTest:pe,alphaHash:fe,combine:M.combine,mapUv:Ze&&m(M.map.channel),aoMapUv:ye&&m(M.aoMap.channel),lightMapUv:_e&&m(M.lightMap.channel),bumpMapUv:Oe&&m(M.bumpMap.channel),normalMapUv:ve&&m(M.normalMap.channel),displacementMapUv:it&&m(M.displacementMap.channel),emissiveMapUv:He&&m(M.emissiveMap.channel),metalnessMapUv:lt&&m(M.metalnessMap.channel),roughnessMapUv:ct&&m(M.roughnessMap.channel),anisotropyMapUv:H&&m(M.anisotropyMap.channel),clearcoatMapUv:y&&m(M.clearcoatMap.channel),clearcoatNormalMapUv:x&&m(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:E&&m(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:P&&m(M.diffuseRoughnessMap.channel),iridescenceMapUv:R&&m(M.iridescenceMap.channel),iridescenceThicknessMapUv:W&&m(M.iridescenceThicknessMap.channel),sheenColorMapUv:V&&m(M.sheenColorMap.channel),sheenRoughnessMapUv:G&&m(M.sheenRoughnessMap.channel),specularMapUv:z&&m(M.specularMap.channel),specularColorMapUv:ee&&m(M.specularColorMap.channel),specularIntensityMapUv:q&&m(M.specularIntensityMap.channel),transmissionMapUv:L&&m(M.transmissionMap.channel),thicknessMapUv:Y&&m(M.thicknessMap.channel),alphaMapUv:re&&m(M.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(ve||bt),vertexNormals:!!X.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!X.attributes.uv&&(Ze||re),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||X.attributes.normal===void 0&&ve===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Re,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:Ne,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:de,decodeVideoTexture:Ze&&M.map.isVideoTexture===!0&&dt.getTransfer(M.map.colorSpace)===Ct,decodeVideoTextureEmissive:He&&M.emissiveMap.isVideoTexture===!0&&dt.getTransfer(M.emissiveMap.colorSpace)===Ct,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===an,flipSided:M.side===mn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Le&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&M.extensions.multiDraw===!0||Nt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function _(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let D in M.defines)w.push(D),w.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(p(w,M),g(w,M)),w.push(M.customProgramCacheKey),w.join()}function p(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapPMREM),M.push(w.envMapMaxLod),M.push(w.envMapSize),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.diffuseRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.numSunLights),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numSunLightShadows),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbeGrids),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function g(M,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function v(M){let w=d[M.type],D;if(w){let C=Nn[w];D=ur.clone(C.uniforms)}else D=M.uniforms;return D}function b(M,w){let D=h.get(w);return D!==void 0?++D.usedTimes:(D=new Xw(s,w,M,i),c.push(D),h.set(w,D)),D}function S(M){if(--M.usedTimes===0){let w=c.indexOf(M);c[w]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function A(M){a.remove(M)}function T(){a.dispose()}return{getParameters:f,getProgramCacheKey:_,getUniforms:v,acquireProgram:b,releaseProgram:S,releaseShaderCache:A,programs:c,dispose:T}}function Kw(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function $w(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function m_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function g_(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function a(d,m,f,_,p,g){let v=s[e];return v===void 0?(v={id:d.id,object:d,geometry:m,material:f,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:g},s[e]=v):(v.id=d.id,v.object=d,v.geometry=m,v.material=f,v.materialVariant=o(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=p,v.group=g),e++,v}function l(d,m,f,_,p,g,v){v.reversedDepth===!0&&(p=-p);let b=a(d,m,f,_,p,g);f.transmission>0?n.push(b):f.transparent===!0?i.push(b):t.push(b)}function c(d,m,f,_,p,g){let v=a(d,m,f,_,p,g);f.transmission>0?n.unshift(v):f.transparent===!0?i.unshift(v):t.unshift(v)}function h(d,m){t.length>1&&t.sort(d||$w),n.length>1&&n.sort(m||m_),i.length>1&&i.sort(m||m_)}function u(){for(let d=e,m=s.length;d<m;d++){let f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function Jw(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new g_,s.set(n,[o])):i>=r.length?(o=new g_,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function jw(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Ie};break;case"SpotLight":t={position:new N,direction:new N,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new N,halfWidth:new N,halfHeight:new N};break}return s[e.id]=t,t}}}function Qw(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var eE=0;function tE(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function nE(s){let e=new jw,t=Qw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new N,r=new qe,o=new qe;function a(c){let h=0,u=0,d=0,m=0,f=0,_=0,p=0,g=0,v=0,b=0,S=0,A=0,T=0,M=0,w=0,D=0;c.sort(tE);for(let B=0,F=c.length;B<F;B++){let k=c[B],X=k.color,$=k.intensity,te=k.distance,J=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Is?J=k.shadow.map.texture:J=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=X.r*$,u+=X.g*$,d+=X.b*$;else if(k.isSunLight){let le=e.get(k);if(le.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let ne=k.shadow,oe=t.get(k);oe.shadowIntensity=ne.intensity,oe.shadowBias=ne.bias,oe.shadowNormalBias=ne.normalBias,oe.shadowRadius=ne.radius,oe.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),n.sunShadow[f]=oe,n.sunShadowMap[f]=J;let Me=ne.getViewportCount();for(let Ne=0;Ne<Me;Ne++)n.sunShadowMatrix[_+Ne]=ne.getMatrix(Ne),n.sunShadowCascade[_+Ne]=ne._cascadeData[Ne];_+=Me,f++}n.sun[m]=le,m++}else if(k.isDirectionalLight){let le=e.get(k);if(le.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let ne=k.shadow,oe=t.get(k);oe.shadowIntensity=ne.intensity,oe.shadowBias=ne.bias,oe.shadowNormalBias=ne.normalBias,oe.shadowRadius=ne.radius,oe.shadowMapSize=ne.mapSize,n.directionalShadow[p]=oe,n.directionalShadowMap[p]=J,n.directionalShadowMatrix[p]=k.shadow.matrix,A++}n.directional[p]=le,p++}else if(k.isSpotLight){let le=e.get(k);le.position.setFromMatrixPosition(k.matrixWorld),le.color.copy(X).multiplyScalar($),le.distance=te,le.coneCos=Math.cos(k.angle),le.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),le.decay=k.decay,n.spot[v]=le;let ne=k.shadow;if(k.map&&(n.spotLightMap[w]=k.map,w++,ne.updateMatrices(k),k.castShadow&&D++),n.spotLightMatrix[v]=ne.matrix,k.castShadow){let oe=t.get(k);oe.shadowIntensity=ne.intensity,oe.shadowBias=ne.bias,oe.shadowNormalBias=ne.normalBias,oe.shadowRadius=ne.radius,oe.shadowMapSize=ne.mapSize,n.spotShadow[v]=oe,n.spotShadowMap[v]=J,M++}v++}else if(k.isRectAreaLight){let le=e.get(k);le.color.copy(X).multiplyScalar($),le.halfWidth.set(k.width*.5,0,0),le.halfHeight.set(0,k.height*.5,0),n.rectArea[b]=le,b++}else if(k.isPointLight){let le=e.get(k);if(le.color.copy(k.color).multiplyScalar(k.intensity),le.distance=k.distance,le.decay=k.decay,k.castShadow){let ne=k.shadow,oe=t.get(k);oe.shadowIntensity=ne.intensity,oe.shadowBias=ne.bias,oe.shadowNormalBias=ne.normalBias,oe.shadowRadius=ne.radius,oe.shadowMapSize=ne.mapSize,oe.shadowCameraNear=ne.camera.near,oe.shadowCameraFar=ne.camera.far,n.pointShadow[g]=oe,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=k.shadow.matrix,T++}n.point[g]=le,g++}else if(k.isHemisphereLight){let le=e.get(k);le.skyColor.copy(k.color).multiplyScalar($),le.groundColor.copy(k.groundColor).multiplyScalar($),n.hemi[S]=le,S++}}b>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.sunLength!==m||C.directionalLength!==p||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==b||C.hemiLength!==S||C.numSunShadows!==f||C.numDirectionalShadows!==A||C.numPointShadows!==T||C.numSpotShadows!==M||C.numSpotMaps!==w)&&(n.sun.length=m,n.directional.length=p,n.spot.length=v,n.rectArea.length=b,n.point.length=g,n.hemi.length=S,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+w-D,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=D,C.sunLength=m,C.directionalLength=p,C.pointLength=g,C.spotLength=v,C.rectAreaLength=b,C.hemiLength=S,C.numSunShadows=f,C.numDirectionalShadows=A,C.numPointShadows=T,C.numSpotShadows=M,C.numSpotMaps=w,n.version=eE++)}function l(c,h){let u=0,d=0,m=0,f=0,_=0,p=0,g=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let S=c[v];if(S.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(g),u++}else if(S.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(g),d++}else if(S.isSpotLight){let A=n.spot[f];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(g),f++}else if(S.isRectAreaLight){let A=n.rectArea[_];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){let A=n.point[m];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),m++}else if(S.isHemisphereLight){let A=n.hemi[p];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function x_(s){let e=new nE(s),t=[],n=[],i=[];function r(u){h.camera=u,t.length=0,n.length=0,i.length=0}function o(u){u.isLightProbeGrid?i.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function iE(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new x_(s),e.set(i,[a])):r>=o.length?(a=new x_(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var sE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rE=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,oE=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],aE=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],__=new qe,ou=new N,xm=new N;function lE(s,e,t){let n=new Ki,i=new ae,r=new ae,o=new rt,a=new fa,l=new pa,c={},h=t.maxTextureSize,u={[Cs]:mn,[mn]:Cs,[an]:an},d=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:sE,fragmentShader:rE}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let f=new et;f.setAttribute("position",new ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ft(f,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wa;let g=this.type;this.render=function(T,M,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===Ep&&(Ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wa);let D=s.getRenderTarget(),C=s.getActiveCubeFace(),B=s.getActiveMipmapLevel(),F=s.state;F.setBlending(or),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let k=g!==this.type;k&&M.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach($=>$.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,$=T.length;X<$;X++){let te=T[X],J=te.shadow;if(J===void 0){Ce("WebGLShadowMap:",te,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;i.copy(J.mapSize);let le=J.getFrameExtents();i.multiply(le),r.copy(J.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/le.x),i.x=r.x*le.x,J.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/le.y),i.y=r.y*le.y,J.mapSize.y=r.y));let ne=s.state.buffers.depth.getReversed();if(J.camera._reversedDepth=ne,J.map===null||k===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===so){if(te.isPointLight){Ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new fn(i.x,i.y,{format:Is,type:Qn,minFilter:Ot,magFilter:Ot,generateMipmaps:!1}),J.map.texture.name=te.name+".shadowMap",J.map.depthTexture=new $i(i.x,i.y,on),J.map.depthTexture.name=te.name+".shadowMapDepth",J.map.depthTexture.format=Li,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Dt,J.map.depthTexture.magFilter=Dt}else te.isPointLight?(J.map=new Ua(i.x),J.map.depthTexture=new na(i.x,ui)):(J.map=new fn(i.x,i.y),J.map.depthTexture=new $i(i.x,i.y,ui)),J.map.depthTexture.name=te.name+".shadowMap",J.map.depthTexture.format=Li,this.type===wa?(J.map.depthTexture.compareFunction=ne?Xd:Wd,J.map.depthTexture.minFilter=Ot,J.map.depthTexture.magFilter=Ot):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Dt,J.map.depthTexture.magFilter=Dt);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==i.x||J.map.height!==i.y)&&J.map.setSize(i.x,i.y);let oe=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();te.isPointLight!==!0&&J.updateMatrices(te,w);let Me=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:w.layers;for(let Ne=0;Ne<oe;Ne++){let je=J.getCamera(Ne);if(te.isPointLight){let ce=J.camera,Te=J.matrix,Ue=te.distance||ce.far;Ue!==ce.far&&(ce.far=Ue,ce.updateProjectionMatrix()),ou.setFromMatrixPosition(te.matrixWorld),ce.position.copy(ou),xm.copy(ce.position),xm.add(oE[Ne]),ce.up.copy(aE[Ne]),ce.lookAt(xm),ce.updateMatrixWorld(),Te.makeTranslation(-ou.x,-ou.y,-ou.z),__.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse),J._frustum.setFromProjectionMatrix(__,ce.coordinateSystem,ce.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)s.setRenderTarget(J.map,Ne),s.clear();else{Ne===0&&(s.setRenderTarget(J.map),s.clear());let ce=J.getViewport(Ne);o.set(r.x*ce.x,r.y*ce.y,r.x*ce.z,r.y*ce.w),F.viewport(o)}n=J.getFrustum(Ne),S(M,w,je,te,Me,this.type)}J.isPointLightShadow!==!0&&this.type===so&&v(J,w),J.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(D,C,B)};function v(T,M){let w=e.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null?T.mapPass=new fn(i.x,i.y,{format:Is,type:Qn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(M,null,w,d,_,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value.set(T.map.width,T.map.height),m.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(M,null,w,m,_,null)}function b(T,M,w,D){let C=null,B=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(B!==void 0)C=B;else if(C=w.isPointLight===!0?l:a,s.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let F=C.uuid,k=M.uuid,X=c[F];X===void 0&&(X={},c[F]=X);let $=X[k];$===void 0&&($=C.clone(),X[k]=$,M.addEventListener("dispose",A)),C=$}if(C.visible=M.visible,C.wireframe=M.wireframe,D===so?C.side=M.shadowSide!==null?M.shadowSide:M.side:C.side=M.shadowSide!==null?M.shadowSide:u[M.side],C.alphaMap=M.alphaMap,C.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,C.map=M.map,C.clipShadows=M.clipShadows,C.clippingPlanes=M.clippingPlanes,C.clipIntersection=M.clipIntersection,C.displacementMap=M.displacementMap,C.displacementScale=M.displacementScale,C.displacementBias=M.displacementBias,C.wireframeLinewidth=M.wireframeLinewidth,C.linewidth=M.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=s.properties.get(C);F.light=w}return C}function S(T,M,w,D,C,B){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&B===so)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let X=e.update(T),$=T.material;if(Array.isArray($)){let te=X.groups;for(let J=0,le=te.length;J<le;J++){let ne=te[J],oe=$[ne.materialIndex];if(oe&&oe.visible){let Me=b(T,oe,D,B);T.onBeforeShadow(s,T,M,w,X,Me,ne),s.renderBufferDirect(w,null,X,Me,T,ne),T.onAfterShadow(s,T,M,w,X,Me,ne)}}}else if($.visible){let te=b(T,$,D,B);T.onBeforeShadow(s,T,M,w,X,te,null),s.renderBufferDirect(w,null,X,te,T,null),T.onAfterShadow(s,T,M,w,X,te,null)}}let k=T.children;for(let X=0,$=k.length;X<$;X++)S(k[X],M,w,D,C,B)}function A(T){T.target.removeEventListener("dispose",A);for(let w in c){let D=c[w],C=T.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function cE(s,e){function t(){let L=!1,Y=new rt,ie=null,re=new rt(0,0,0,0);return{setMask:function(pe){ie!==pe&&!L&&(s.colorMask(pe,pe,pe,pe),ie=pe)},setLocked:function(pe){L=pe},setClear:function(pe,fe,Le,de,ke){ke===!0&&(pe*=de,fe*=de,Le*=de),Y.set(pe,fe,Le,de),re.equals(Y)===!1&&(s.clearColor(pe,fe,Le,de),re.copy(Y))},reset:function(){L=!1,ie=null,re.set(-1,0,0,0)}}}function n(){let L=!1,Y=!1,ie=null,re=null,pe=null;return{setReversed:function(fe){if(Y!==fe){let Le=e.get("EXT_clip_control");fe?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),Y=fe;let de=pe;pe=null,this.setClear(de)}},getReversed:function(){return Y},setTest:function(fe){fe?Re(s.DEPTH_TEST):We(s.DEPTH_TEST)},setMask:function(fe){ie!==fe&&!L&&(s.depthMask(fe),ie=fe)},setFunc:function(fe){if(Y&&(fe=Gx[fe]),re!==fe){switch(fe){case pl:s.depthFunc(s.NEVER);break;case ml:s.depthFunc(s.ALWAYS);break;case gl:s.depthFunc(s.LESS);break;case Pr:s.depthFunc(s.LEQUAL);break;case xl:s.depthFunc(s.EQUAL);break;case _l:s.depthFunc(s.GEQUAL);break;case yl:s.depthFunc(s.GREATER);break;case vl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}re=fe}},setLocked:function(fe){L=fe},setClear:function(fe){pe!==fe&&(pe=fe,Y&&(fe=1-fe),s.clearDepth(fe))},reset:function(){L=!1,ie=null,re=null,pe=null,Y=!1}}}function i(){let L=!1,Y=null,ie=null,re=null,pe=null,fe=null,Le=null,de=null,ke=null;return{setTest:function(Pe){L||(Pe?Re(s.STENCIL_TEST):We(s.STENCIL_TEST))},setMask:function(Pe){Y!==Pe&&!L&&(s.stencilMask(Pe),Y=Pe)},setFunc:function(Pe,xe,$e){(ie!==Pe||re!==xe||pe!==$e)&&(s.stencilFunc(Pe,xe,$e),ie=Pe,re=xe,pe=$e)},setOp:function(Pe,xe,$e){(fe!==Pe||Le!==xe||de!==$e)&&(s.stencilOp(Pe,xe,$e),fe=Pe,Le=xe,de=$e)},setLocked:function(Pe){L=Pe},setClear:function(Pe){ke!==Pe&&(s.clearStencil(Pe),ke=Pe)},reset:function(){L=!1,Y=null,ie=null,re=null,pe=null,fe=null,Le=null,de=null,ke=null}}}let r=new t,o=new n,a=new i,l={},c=new WeakMap,h={},u={},d={},m=new WeakMap,f=[],_=null,p=!1,g=null,v=null,b=null,S=null,A=null,T=null,M=null,w=new Ie(0,0,0),D=0,C=!1,B=null,F=null,k=null,X=null,$=null,te=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,le=0,ne=s.getParameter(s.VERSION);ne.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(ne)[1]),J=le>=1):ne.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),J=le>=2);let oe=null,Me={},Ne=s.getParameter(s.SCISSOR_BOX),je=s.getParameter(s.VIEWPORT),ce=new rt().fromArray(Ne),Te=new rt().fromArray(je);function Ue(L,Y,ie,re){let pe=new Uint8Array(4),fe=s.createTexture();s.bindTexture(L,fe),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Le=0;Le<ie;Le++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(Y,0,s.RGBA,1,1,re,0,s.RGBA,s.UNSIGNED_BYTE,pe):s.texImage2D(Y+Le,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,pe);return fe}let Xe={};Xe[s.TEXTURE_2D]=Ue(s.TEXTURE_2D,s.TEXTURE_2D,1),Xe[s.TEXTURE_CUBE_MAP]=Ue(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xe[s.TEXTURE_2D_ARRAY]=Ue(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Xe[s.TEXTURE_3D]=Ue(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Re(s.DEPTH_TEST),o.setFunc(Pr),ve(!1),it(wd),Re(s.CULL_FACE),_e(or);function Re(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function We(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function Nt(L,Y){return L===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===Y&&d[s.READ_FRAMEBUFFER]===Y?!1:(s.bindFramebuffer(s.FRAMEBUFFER,Y),d[s.DRAW_FRAMEBUFFER]=Y,d[s.READ_FRAMEBUFFER]=Y,!0):d[L]===Y?!1:(s.bindFramebuffer(L,Y),d[L]=Y,!0)}function Ze(L){return L===s.FRAMEBUFFER&&(L=s.DRAW_FRAMEBUFFER),d[L]||null}function Je(L,Y){let ie=f,re=!1;if(L){ie=m.get(Y),ie===void 0&&(ie=[],m.set(Y,ie));let pe=L.textures;if(ie.length!==pe.length||ie[0]!==s.COLOR_ATTACHMENT0){for(let fe=0,Le=pe.length;fe<Le;fe++)ie[fe]=s.COLOR_ATTACHMENT0+fe;ie.length=pe.length,re=!0}}else ie[0]!==s.BACK&&(ie[0]=s.BACK,re=!0);re&&s.drawBuffers(ie)}function _t(L){return _!==L?(s.useProgram(L),_=L,!0):!1}let he={[ar]:s.FUNC_ADD,[Ap]:s.FUNC_SUBTRACT,[Rp]:s.FUNC_REVERSE_SUBTRACT};he[Cp]=s.MIN,he[Ip]=s.MAX;let ye={[Pp]:s.ZERO,[Lp]:s.ONE,[Dp]:s.SRC_COLOR,[Rd]:s.SRC_ALPHA,[kp]:s.SRC_ALPHA_SATURATE,[Fp]:s.DST_COLOR,[Up]:s.DST_ALPHA,[Np]:s.ONE_MINUS_SRC_COLOR,[Cd]:s.ONE_MINUS_SRC_ALPHA,[Bp]:s.ONE_MINUS_DST_COLOR,[Op]:s.ONE_MINUS_DST_ALPHA,[zp]:s.CONSTANT_COLOR,[Gp]:s.ONE_MINUS_CONSTANT_COLOR,[Vp]:s.CONSTANT_ALPHA,[Hp]:s.ONE_MINUS_CONSTANT_ALPHA};function _e(L,Y,ie,re,pe,fe,Le,de,ke,Pe){if(L===or){p===!0&&(We(s.BLEND),p=!1);return}if(p===!1&&(Re(s.BLEND),p=!0),L!==Tp){if(L!==g||Pe!==C){if((v!==ar||A!==ar)&&(s.blendEquation(s.FUNC_ADD),v=ar,A=ar),Pe)switch(L){case ro:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ed:s.blendFunc(s.ONE,s.ONE);break;case Td:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ad:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ze("WebGLState: Invalid blending: ",L);break}else switch(L){case ro:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ed:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Td:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ad:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",L);break}b=null,S=null,T=null,M=null,w.set(0,0,0),D=0,g=L,C=Pe}return}pe=pe||Y,fe=fe||ie,Le=Le||re,(Y!==v||pe!==A)&&(s.blendEquationSeparate(he[Y],he[pe]),v=Y,A=pe),(ie!==b||re!==S||fe!==T||Le!==M)&&(s.blendFuncSeparate(ye[ie],ye[re],ye[fe],ye[Le]),b=ie,S=re,T=fe,M=Le),(de.equals(w)===!1||ke!==D)&&(s.blendColor(de.r,de.g,de.b,ke),w.copy(de),D=ke),g=L,C=!1}function Oe(L,Y){L.side===an?We(s.CULL_FACE):Re(s.CULL_FACE);let ie=L.side===mn;Y&&(ie=!ie),ve(ie),L.blending===ro&&L.transparent===!1?_e(or):_e(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let re=L.stencilWrite;a.setTest(re),re&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),lt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Re(s.SAMPLE_ALPHA_TO_COVERAGE):We(s.SAMPLE_ALPHA_TO_COVERAGE)}function ve(L){B!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),B=L)}function it(L){L!==bp?(Re(s.CULL_FACE),L!==F&&(L===wd?s.cullFace(s.BACK):L===wp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):We(s.CULL_FACE),F=L}function He(L){L!==k&&(J&&s.lineWidth(L),k=L)}function lt(L,Y,ie){L?(Re(s.POLYGON_OFFSET_FILL),(X!==Y||$!==ie)&&(X=Y,$=ie,o.getReversed()&&(Y=-Y,ie=-ie),s.polygonOffset(Y,ie))):We(s.POLYGON_OFFSET_FILL)}function ct(L){L?Re(s.SCISSOR_TEST):We(s.SCISSOR_TEST)}function bt(L){L===void 0&&(L=s.TEXTURE0+te-1),oe!==L&&(s.activeTexture(L),oe=L)}function Z(L,Y,ie){ie===void 0&&(oe===null?ie=s.TEXTURE0+te-1:ie=oe);let re=Me[ie];re===void 0&&(re={type:void 0,texture:void 0},Me[ie]=re),(re.type!==L||re.texture!==Y)&&(oe!==ie&&(s.activeTexture(ie),oe=ie),s.bindTexture(L,Y||Xe[L]),re.type=L,re.texture=Y)}function Tt(){let L=Me[oe];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function ut(){try{s.compressedTexImage2D(...arguments)}catch(L){ze("WebGLState:",L)}}function Ut(){try{s.compressedTexImage3D(...arguments)}catch(L){ze("WebGLState:",L)}}function Se(){try{s.texSubImage2D(...arguments)}catch(L){ze("WebGLState:",L)}}function Xt(){try{s.texSubImage3D(...arguments)}catch(L){ze("WebGLState:",L)}}function Ke(){try{s.compressedTexSubImage2D(...arguments)}catch(L){ze("WebGLState:",L)}}function H(){try{s.compressedTexSubImage3D(...arguments)}catch(L){ze("WebGLState:",L)}}function y(){try{s.texStorage2D(...arguments)}catch(L){ze("WebGLState:",L)}}function x(){try{s.texStorage3D(...arguments)}catch(L){ze("WebGLState:",L)}}function E(){try{s.texImage2D(...arguments)}catch(L){ze("WebGLState:",L)}}function P(){try{s.texImage3D(...arguments)}catch(L){ze("WebGLState:",L)}}function R(L){return u[L]!==void 0?u[L]:s.getParameter(L)}function W(L,Y){u[L]!==Y&&(s.pixelStorei(L,Y),u[L]=Y)}function V(L){ce.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),ce.copy(L))}function G(L){Te.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),Te.copy(L))}function z(L,Y){let ie=c.get(Y);ie===void 0&&(ie=new WeakMap,c.set(Y,ie));let re=ie.get(L);re===void 0&&(re=s.getUniformBlockIndex(Y,L.name),s.uniformBlockBinding(Y,re,re),ie.set(L,re))}function ee(L,Y,ie){let pe=c.get(Y).get(L);l[pe]!==ie&&(s.bindBufferBase(s.UNIFORM_BUFFER,pe,ie),l[pe]=ie)}function q(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},oe=null,Me={},d={},l={},m=new WeakMap,f=[],_=null,p=!1,g=null,v=null,b=null,S=null,A=null,T=null,M=null,w=new Ie(0,0,0),D=0,C=!1,B=null,F=null,k=null,X=null,$=null,ce.set(0,0,s.canvas.width,s.canvas.height),Te.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Re,disable:We,bindFramebuffer:Nt,getBoundFramebuffer:Ze,drawBuffers:Je,useProgram:_t,setBlending:_e,setMaterial:Oe,setFlipSided:ve,setCullFace:it,setLineWidth:He,setPolygonOffset:lt,setScissorTest:ct,activeTexture:bt,bindTexture:Z,unbindTexture:Tt,compressedTexImage2D:ut,compressedTexImage3D:Ut,texImage2D:E,texImage3D:P,pixelStorei:W,getParameter:R,updateUBOMapping:z,uniformBlockBinding:ee,texStorage2D:y,texStorage3D:x,texSubImage2D:Se,texSubImage3D:Xt,compressedTexSubImage2D:Ke,compressedTexSubImage3D:H,scissor:V,viewport:G,reset:q}}function uE(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap,u=new Set,d,m=new WeakMap,f=new Set,_=new FinalizationRegistry(y=>f.delete(y)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(y,x){return p?new OffscreenCanvas(y,x):Ko("canvas")}function v(y,x,E){let P=1,R=H(y);if((R.width>E||R.height>E)&&(P=E/Math.max(R.width,R.height)),P<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let W=Math.floor(P*R.width),V=Math.floor(P*R.height);d===void 0&&(d=g(W,V));let G=x?g(W,V):d;return G.width=W,G.height=V,G.getContext("2d").drawImage(y,0,0,W,V),Ce("WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+W+"x"+V+")."),G}else return"data"in y&&Ce("WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),y;return y}function b(y){return y.type===on&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:y.generateMipmaps}function S(y){s.generateMipmap(y)}function A(y){return y.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?s.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(y,x,E,P,R,W=!1){if(y!==null){if(s[y]!==void 0)return s[y];Ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let V;P&&(V=e.get("EXT_texture_norm16"),V||Ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let G=x;if(x===s.RED&&(E===s.FLOAT&&(G=s.R32F),E===s.HALF_FLOAT&&(G=s.R16F),E===s.UNSIGNED_BYTE&&(G=s.R8),E===s.UNSIGNED_SHORT&&V&&(G=V.R16_EXT),E===s.SHORT&&V&&(G=V.R16_SNORM_EXT)),x===s.RED_INTEGER&&(E===s.UNSIGNED_BYTE&&(G=s.R8UI),E===s.UNSIGNED_SHORT&&(G=s.R16UI),E===s.UNSIGNED_INT&&(G=s.R32UI),E===s.BYTE&&(G=s.R8I),E===s.SHORT&&(G=s.R16I),E===s.INT&&(G=s.R32I)),x===s.RG&&(E===s.FLOAT&&(G=s.RG32F),E===s.HALF_FLOAT&&(G=s.RG16F),E===s.UNSIGNED_BYTE&&(G=s.RG8),E===s.UNSIGNED_SHORT&&V&&(G=V.RG16_EXT),E===s.SHORT&&V&&(G=V.RG16_SNORM_EXT)),x===s.RG_INTEGER&&(E===s.UNSIGNED_BYTE&&(G=s.RG8UI),E===s.UNSIGNED_SHORT&&(G=s.RG16UI),E===s.UNSIGNED_INT&&(G=s.RG32UI),E===s.BYTE&&(G=s.RG8I),E===s.SHORT&&(G=s.RG16I),E===s.INT&&(G=s.RG32I)),x===s.RGB_INTEGER&&(E===s.UNSIGNED_BYTE&&(G=s.RGB8UI),E===s.UNSIGNED_SHORT&&(G=s.RGB16UI),E===s.UNSIGNED_INT&&(G=s.RGB32UI),E===s.BYTE&&(G=s.RGB8I),E===s.SHORT&&(G=s.RGB16I),E===s.INT&&(G=s.RGB32I)),x===s.RGBA_INTEGER&&(E===s.UNSIGNED_BYTE&&(G=s.RGBA8UI),E===s.UNSIGNED_SHORT&&(G=s.RGBA16UI),E===s.UNSIGNED_INT&&(G=s.RGBA32UI),E===s.BYTE&&(G=s.RGBA8I),E===s.SHORT&&(G=s.RGBA16I),E===s.INT&&(G=s.RGBA32I)),x===s.RGB&&(E===s.UNSIGNED_SHORT&&V&&(G=V.RGB16_EXT),E===s.SHORT&&V&&(G=V.RGB16_SNORM_EXT),E===s.UNSIGNED_INT_5_9_9_9_REV&&(G=s.RGB9_E5),E===s.UNSIGNED_INT_10F_11F_11F_REV&&(G=s.R11F_G11F_B10F)),x===s.RGBA){let z=W?Zo:dt.getTransfer(R);E===s.FLOAT&&(G=s.RGBA32F),E===s.HALF_FLOAT&&(G=s.RGBA16F),E===s.UNSIGNED_BYTE&&(G=z===Ct?s.SRGB8_ALPHA8:s.RGBA8),E===s.UNSIGNED_SHORT&&V&&(G=V.RGBA16_EXT),E===s.SHORT&&V&&(G=V.RGBA16_SNORM_EXT),E===s.UNSIGNED_SHORT_4_4_4_4&&(G=s.RGBA4),E===s.UNSIGNED_SHORT_5_5_5_1&&(G=s.RGB5_A1)}return(G===s.R16F||G===s.R32F||G===s.RG16F||G===s.RG32F||G===s.RGBA16F||G===s.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function M(y,x){let E;return y?x===null||x===ui||x===cr?E=s.DEPTH24_STENCIL8:x===on?E=s.DEPTH32F_STENCIL8:x===co&&(E=s.DEPTH24_STENCIL8,Ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ui||x===cr?E=s.DEPTH_COMPONENT24:x===on?E=s.DEPTH_COMPONENT32F:x===co&&(E=s.DEPTH_COMPONENT16),E}function w(y,x){return b(y)===!0||y.isFramebufferTexture&&y.minFilter!==Dt&&y.minFilter!==Ot?Math.log2(Math.max(x.width,x.height))+1:y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?x.mipmaps.length:1}function D(y){let x=new WeakRef(y);n.get(y).__ref=x,f.add(x),_.register(y,x,x)}function C(y){let x=n.get(y).__ref;x!==void 0&&(f.delete(x),_.unregister(x))}function B(y){k(y.target)}function F(y){X(y.target)}function k(y){y.removeEventListener("dispose",B),C(y),te(y),y.isVideoTexture&&h.delete(y),y.isHTMLTexture&&u.delete(y)}function X(y){y.removeEventListener("dispose",F),C(y),le(y)}function $(){for(let y of f){let x=y.deref();x!==void 0&&(x.isRenderTarget===!0?X(x):k(x))}f.clear(),u.clear()}function te(y){let x=n.get(y);if(x.__webglInit===void 0)return;let E=y.source,P=m.get(E);if(P){let R=P[x.__cacheKey];R.usedTimes--,R.usedTimes===0&&J(y),Object.keys(P).length===0&&m.delete(E)}n.remove(y)}function J(y){let x=n.get(y);s.deleteTexture(x.__webglTexture);let E=y.source,P=m.get(E);delete P[x.__cacheKey],o.memory.textures--}function le(y){let x=n.get(y);x.__depthDisposeCallback&&x.__depthDisposeCallback();let E=y.depthTexture;if(E&&E.renderTarget===y&&k(E),y.isWebGLCubeRenderTarget)for(let R=0;R<6;R++){if(Array.isArray(x.__webglFramebuffer[R]))for(let W=0;W<x.__webglFramebuffer[R].length;W++)s.deleteFramebuffer(x.__webglFramebuffer[R][W]);else s.deleteFramebuffer(x.__webglFramebuffer[R]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[R])}else{if(Array.isArray(x.__webglFramebuffer))for(let R=0;R<x.__webglFramebuffer.length;R++)s.deleteFramebuffer(x.__webglFramebuffer[R]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let R=0;R<x.__webglColorRenderbuffer.length;R++)x.__webglColorRenderbuffer[R]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[R]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let P=y.textures;for(let R=0,W=P.length;R<W;R++){let V=n.get(P[R]);V.__webglTexture&&(s.deleteTexture(V.__webglTexture),o.memory.textures--),n.remove(P[R])}n.remove(y)}let ne=0;function oe(){ne=0}function Me(){return ne}function Ne(y){ne=y}function je(){let y=ne;return y>=i.maxTextures&&Ce("WebGLTextures: Trying to use "+(y+1)+" texture units while this GPU supports only "+i.maxTextures),ne+=1,y}function ce(y){let x=[];return x.push(y.wrapS),x.push(y.wrapT),x.push(y.wrapR||0),x.push(y.magFilter),x.push(y.minFilter),x.push(y.anisotropy),x.push(y.internalFormat),x.push(y.format),x.push(y.type),x.push(y.generateMipmaps),x.push(y.mipmapsAutoUpdate),x.push(y.premultiplyAlpha),x.push(y.flipY),x.push(y.unpackAlignment),x.push(y.colorSpace),x.join()}function Te(y,x){let E=n.get(y);if(y.isVideoTexture&&Xt(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&E.__version!==y.version){let P=y.image;if(P===null)Ce("WebGLRenderer: Texture marked for update but no image data found.");else if(P.complete===!1)Ce("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(E,y,x);return}}else y.isExternalTexture&&(E.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,E.__webglTexture,s.TEXTURE0+x)}function Ue(y,x){let E=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&E.__version!==y.version){_e(E,y,x);return}else y.isExternalTexture&&(E.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,E.__webglTexture,s.TEXTURE0+x)}function Xe(y,x){let E=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&E.__version!==y.version){_e(E,y,x);return}t.bindTexture(s.TEXTURE_3D,E.__webglTexture,s.TEXTURE0+x)}function Re(y,x){let E=n.get(y);if(y.version>0&&E.__version!==y.version){Oe(E,y,x);return}t.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+x)}let We={[Kn]:s.REPEAT,[xn]:s.CLAMP_TO_EDGE,[Ys]:s.MIRRORED_REPEAT},Nt={[Dt]:s.NEAREST,[lr]:s.NEAREST_MIPMAP_NEAREST,[lo]:s.NEAREST_MIPMAP_LINEAR,[Ot]:s.LINEAR,[Ta]:s.LINEAR_MIPMAP_NEAREST,[jn]:s.LINEAR_MIPMAP_LINEAR},Ze={[nm]:s.NEVER,[qd]:s.ALWAYS,[im]:s.LESS,[Wd]:s.LEQUAL,[sm]:s.EQUAL,[Xd]:s.GEQUAL,[rm]:s.GREATER,[om]:s.NOTEQUAL};function Je(y,x){let E=x.magFilter,P=x.minFilter;if(x.type===on&&x.format!==Li&&x.format!==Fi&&e.has("OES_texture_float_linear")===!1&&((E!==Dt||P!==Dt&&P!==lr)&&rn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),E=Dt,P=P!==Dt&&P!==Ot&&x.mipmaps.length>0?lr:Dt),s.texParameteri(y,s.TEXTURE_WRAP_S,We[x.wrapS]),s.texParameteri(y,s.TEXTURE_WRAP_T,We[x.wrapT]),(y===s.TEXTURE_3D||y===s.TEXTURE_2D_ARRAY)&&s.texParameteri(y,s.TEXTURE_WRAP_R,We[x.wrapR]),s.texParameteri(y,s.TEXTURE_MAG_FILTER,Nt[E]),s.texParameteri(y,s.TEXTURE_MIN_FILTER,Nt[P]),x.compareFunction&&(s.texParameteri(y,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(y,s.TEXTURE_COMPARE_FUNC,Ze[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Dt||x.minFilter!==lo&&x.minFilter!==jn||x.type===on&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let R=e.get("EXT_texture_filter_anisotropic");s.texParameterf(y,R.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function _t(y,x){let E=!1;y.__webglInit===void 0&&(y.__webglInit=!0,x.addEventListener("dispose",B),D(x));let P=x.source,R=m.get(P);R===void 0&&(R={},m.set(P,R));let W=ce(x);if(W!==y.__cacheKey){R[W]===void 0&&(R[W]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,E=!0),R[W].usedTimes++;let V=R[y.__cacheKey];V!==void 0&&(R[y.__cacheKey].usedTimes--,V.usedTimes===0&&J(x)),y.__cacheKey=W,y.__webglTexture=R[W].texture}return E}function he(y,x,E){return Math.floor(Math.floor(y/E)/x)}function ye(y,x,E,P){let W=y.updateRanges;if(W.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,x.width,x.height,E,P,x.data);else{W.sort((q,L)=>q.start-L.start);let V=0;for(let q=1;q<W.length;q++){let L=W[V],Y=W[q],ie=L.start+L.count,re=he(Y.start,x.width,4),pe=he(L.start,x.width,4);Y.start<=ie+1&&re===pe&&he(Y.start+Y.count-1,x.width,4)===re?L.count=Math.max(L.count,Y.start+Y.count-L.start):(++V,W[V]=Y)}W.length=V+1;let G=t.getParameter(s.UNPACK_ROW_LENGTH),z=t.getParameter(s.UNPACK_SKIP_PIXELS),ee=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,x.width);for(let q=0,L=W.length;q<L;q++){let Y=W[q],ie=Math.floor(Y.start/4),re=Math.ceil(Y.count/4),pe=ie%x.width,fe=Math.floor(ie/x.width),Le=re,de=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(s.UNPACK_SKIP_ROWS,fe),t.texSubImage2D(s.TEXTURE_2D,0,pe,fe,Le,de,E,P,x.data)}y.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,G),t.pixelStorei(s.UNPACK_SKIP_PIXELS,z),t.pixelStorei(s.UNPACK_SKIP_ROWS,ee)}}function _e(y,x,E){let P=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(P=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&(P=s.TEXTURE_3D);let R=_t(y,x),W=x.source;t.bindTexture(P,y.__webglTexture,s.TEXTURE0+E);let V=n.get(W);if(W.version!==V.__version||R===!0){if(t.activeTexture(s.TEXTURE0+E),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let de=dt.getPrimaries(dt.workingColorSpace),ke=x.colorSpace===vi?null:dt.getPrimaries(x.colorSpace),Pe=x.colorSpace===vi||de===ke?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe)}t.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment);let z=v(x.image,!1,i.maxTextureSize);z=Ke(x,z);let ee=r.convert(x.format,x.colorSpace),q=r.convert(x.type),L=T(x.internalFormat,ee,q,x.normalized,x.colorSpace,x.isVideoTexture);Je(P,x);let Y,ie=x.mipmaps,re=x.isVideoTexture!==!0,pe=V.__version===void 0||R===!0,fe=W.dataReady,Le=w(x,z);if(x.isDepthTexture)L=M(x.format===Fi,x.type),pe&&(re?t.texStorage2D(s.TEXTURE_2D,1,L,z.width,z.height):t.texImage2D(s.TEXTURE_2D,0,L,z.width,z.height,0,ee,q,null));else if(x.isDataTexture)if(ie.length>0){re&&pe&&t.texStorage2D(s.TEXTURE_2D,Le,L,ie[0].width,ie[0].height);for(let de=0,ke=ie.length;de<ke;de++)Y=ie[de],re?fe&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,Y.width,Y.height,ee,q,Y.data):t.texImage2D(s.TEXTURE_2D,de,L,Y.width,Y.height,0,ee,q,Y.data);x.generateMipmaps=!1}else re?(pe&&t.texStorage2D(s.TEXTURE_2D,Le,L,z.width,z.height),fe&&ye(x,z,ee,q)):t.texImage2D(s.TEXTURE_2D,0,L,z.width,z.height,0,ee,q,z.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){re&&pe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Le,L,ie[0].width,ie[0].height,z.depth);for(let de=0,ke=ie.length;de<ke;de++)if(Y=ie[de],x.format!==_n)if(ee!==null)if(re){if(fe)if(x.layerUpdates.size>0){let Pe=Kd(Y.width,Y.height,x.format,x.type);for(let xe of x.layerUpdates){let $e=Y.data.subarray(xe*Pe/Y.data.BYTES_PER_ELEMENT,(xe+1)*Pe/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,xe,Y.width,Y.height,1,ee,$e)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,0,Y.width,Y.height,z.depth,ee,Y.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,de,L,Y.width,Y.height,z.depth,0,Y.data,0,0);else Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?fe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,0,Y.width,Y.height,z.depth,ee,q,Y.data):t.texImage3D(s.TEXTURE_2D_ARRAY,de,L,Y.width,Y.height,z.depth,0,ee,q,Y.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{re&&pe&&t.texStorage2D(s.TEXTURE_2D,Le,L,ie[0].width,ie[0].height);for(let de=0,ke=ie.length;de<ke;de++)Y=ie[de],x.format!==_n?ee!==null?re?fe&&t.compressedTexSubImage2D(s.TEXTURE_2D,de,0,0,Y.width,Y.height,ee,Y.data):t.compressedTexImage2D(s.TEXTURE_2D,de,L,Y.width,Y.height,0,Y.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?fe&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,Y.width,Y.height,ee,q,Y.data):t.texImage2D(s.TEXTURE_2D,de,L,Y.width,Y.height,0,ee,q,Y.data)}else if(x.isDataArrayTexture)if(re){if(pe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Le,L,z.width,z.height,z.depth),fe)if(x.layerUpdates.size>0){let de=Kd(z.width,z.height,x.format,x.type);for(let ke of x.layerUpdates){let Pe=z.data.subarray(ke*de/z.data.BYTES_PER_ELEMENT,(ke+1)*de/z.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ke,z.width,z.height,1,ee,q,Pe)}x.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,z.width,z.height,z.depth,ee,q,z.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,L,z.width,z.height,z.depth,0,ee,q,z.data);else if(x.isData3DTexture)re?(pe&&t.texStorage3D(s.TEXTURE_3D,Le,L,z.width,z.height,z.depth),fe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,z.width,z.height,z.depth,ee,q,z.data)):t.texImage3D(s.TEXTURE_3D,0,L,z.width,z.height,z.depth,0,ee,q,z.data);else if(x.isFramebufferTexture){if(pe)if(re)t.texStorage2D(s.TEXTURE_2D,Le,L,z.width,z.height);else{let de=z.width,ke=z.height;for(let Pe=0;Pe<Le;Pe++)t.texImage2D(s.TEXTURE_2D,Pe,L,de,ke,0,ee,q,null),de>>=1,ke>>=1}}else if(x.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let de=s.canvas;if(de.getAttribute("content")!=="drawable"&&de.setAttribute("content","drawable"),z.hasAttribute("drawable")||z.setAttribute("drawable",""),z.parentNode!==de){de.appendChild(z),u.add(x),de.onpaint=$e=>{let pt=$e.changedElements;for(let qt of u)pt.includes(qt.image)&&(qt.needsUpdate=!0)},de.requestPaint();return}let ke;try{ke=de.getElementImageDefaultSize(z)}catch($e){if($e.name!=="InvalidStateError")throw $e;de.requestPaint();return}let Pe=Math.ceil(ke.width),xe=Math.ceil(ke.height);if(Pe===0||xe===0)return;(pe||y.__width!==Pe||y.__height!==xe)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Pe,xe,0,s.RGBA,s.UNSIGNED_BYTE,null),y.__width=Pe,y.__height=xe),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,z,{width:Pe,height:xe}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ie.length>0){if(re&&pe){let de=H(ie[0]);t.texStorage2D(s.TEXTURE_2D,Le,L,de.width,de.height)}for(let de=0,ke=ie.length;de<ke;de++)Y=ie[de],re?fe&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,ee,q,Y):t.texImage2D(s.TEXTURE_2D,de,L,ee,q,Y);x.generateMipmaps=!1}else if(re){if(pe){let de=H(z);t.texStorage2D(s.TEXTURE_2D,Le,L,de.width,de.height)}fe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ee,q,z)}else t.texImage2D(s.TEXTURE_2D,0,L,ee,q,z);b(x)&&x.mipmapsAutoUpdate===!0&&S(P),V.__version=W.version,x.onUpdate&&x.onUpdate(x)}y.__version=x.version}function Oe(y,x,E){if(x.image.length!==6)return;let P=_t(y,x),R=x.source;t.bindTexture(s.TEXTURE_CUBE_MAP,y.__webglTexture,s.TEXTURE0+E);let W=n.get(R);if(R.version!==W.__version||P===!0){t.activeTexture(s.TEXTURE0+E);let V=dt.getPrimaries(dt.workingColorSpace),G=x.colorSpace===vi?null:dt.getPrimaries(x.colorSpace),z=x.colorSpace===vi||V===G?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,z);let ee=x.isCompressedTexture||x.image[0].isCompressedTexture,q=x.image[0]&&x.image[0].isDataTexture,L=[];for(let xe=0;xe<6;xe++)!ee&&!q?L[xe]=v(x.image[xe],!0,i.maxCubemapSize):L[xe]=q?x.image[xe].image:x.image[xe],L[xe]=Ke(x,L[xe]);let Y=L[0],ie=r.convert(x.format,x.colorSpace),re=r.convert(x.type),pe=T(x.internalFormat,ie,re,x.normalized,x.colorSpace),fe=x.isVideoTexture!==!0,Le=W.__version===void 0||P===!0,de=R.dataReady,ke=w(x,Y);Je(s.TEXTURE_CUBE_MAP,x);let Pe;if(x.isDepthTexture){if(pe=M(x.format===Fi,x.type),Le)if(fe)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,pe,Y.width,Y.height);else for(let xe=0;xe<6;xe++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,pe,Y.width,Y.height,0,ie,re,null)}else if(ee){fe&&Le&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ke,pe,Y.width,Y.height);for(let xe=0;xe<6;xe++){Pe=L[xe].mipmaps;for(let $e=0;$e<Pe.length;$e++){let pt=Pe[$e];x.format!==_n?ie!==null?fe?de&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e,0,0,pt.width,pt.height,ie,pt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e,pe,pt.width,pt.height,0,pt.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e,0,0,pt.width,pt.height,ie,re,pt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e,pe,pt.width,pt.height,0,ie,re,pt.data)}}}else{if(Pe=x.mipmaps,fe&&Le){Pe.length>0&&ke++;let xe=H(L[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ke,pe,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(q){fe?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,L[xe].width,L[xe].height,ie,re,L[xe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,pe,L[xe].width,L[xe].height,0,ie,re,L[xe].data);for(let $e=0;$e<Pe.length;$e++){let qt=Pe[$e].image[xe].image;fe?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e+1,0,0,qt.width,qt.height,ie,re,qt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e+1,pe,qt.width,qt.height,0,ie,re,qt.data)}}else{fe?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ie,re,L[xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,pe,ie,re,L[xe]);for(let $e=0;$e<Pe.length;$e++){let pt=Pe[$e];fe?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e+1,0,0,ie,re,pt.image[xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e+1,pe,ie,re,pt.image[xe])}}}b(x)&&x.mipmapsAutoUpdate===!0&&S(s.TEXTURE_CUBE_MAP),W.__version=R.version,x.onUpdate&&x.onUpdate(x)}y.__version=x.version}function ve(y,x,E,P,R,W){let V=r.convert(E.format,E.colorSpace),G=r.convert(E.type),z=T(E.internalFormat,V,G,E.normalized,E.colorSpace),ee=n.get(x),q=n.get(E);if(q.__renderTarget=x,!ee.__hasExternalTextures){let L=Math.max(1,x.width>>W),Y=Math.max(1,x.height>>W);R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY?t.texImage3D(R,W,z,L,Y,x.depth,0,V,G,null):t.texImage2D(R,W,z,L,Y,0,V,G,null)}t.bindFramebuffer(s.FRAMEBUFFER,y),Se(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,P,R,q.__webglTexture,0,Ut(x)):(R===s.TEXTURE_2D||R>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&R<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,P,R,q.__webglTexture,W),t.bindFramebuffer(s.FRAMEBUFFER,null)}function it(y,x,E){if(s.bindRenderbuffer(s.RENDERBUFFER,y),x.depthBuffer){let P=x.depthTexture,R=P&&P.isDepthTexture?P.type:null,W=M(x.stencilBuffer,R),V=x.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Se(x)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ut(x),W,x.width,x.height):E?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ut(x),W,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,W,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,V,s.RENDERBUFFER,y)}else{let P=x.textures;for(let R=0;R<P.length;R++){let W=P[R],V=r.convert(W.format,W.colorSpace),G=r.convert(W.type),z=T(W.internalFormat,V,G,W.normalized,W.colorSpace);Se(x)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ut(x),z,x.width,x.height):E?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ut(x),z,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,z,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function He(y,x,E){let P=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,y),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let R=n.get(x.depthTexture);R.__renderTarget=x;let W=P?x.depthTexture.image[0]:x.depthTexture.image;(!R.__webglTexture||W.width!==x.width||W.height!==x.height)&&(W.width=x.width,W.height=x.height,x.depthTexture.needsUpdate=!0),P?Re(x.depthTexture,0):Te(x.depthTexture,0);let V=R.__webglTexture,G=Ut(x),z=P?s.TEXTURE_CUBE_MAP_POSITIVE_X+E:s.TEXTURE_2D,ee=x.depthTexture.format===Fi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(x.depthTexture.format===Li)Se(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ee,z,V,0,G):s.framebufferTexture2D(s.FRAMEBUFFER,ee,z,V,0);else if(x.depthTexture.format===Fi)Se(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ee,z,V,0,G):s.framebufferTexture2D(s.FRAMEBUFFER,ee,z,V,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(y){let x=n.get(y),E=y.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==y.depthTexture){let P=y.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),P){let R=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,P.removeEventListener("dispose",R)};P.addEventListener("dispose",R),x.__depthDisposeCallback=R}x.__boundDepthTexture=P}if(y.depthTexture&&!x.__autoAllocateDepthBuffer)if(E)for(let P=0;P<6;P++)He(x.__webglFramebuffer[P],y,P);else y.texture.mipmaps.length>0?He(x.__webglFramebuffer[0],y,0):He(x.__webglFramebuffer,y,0);else if(E){x.__webglDepthbuffer=[];for(let P=0;P<6;P++)if(t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[P]),x.__webglDepthbuffer[P]===void 0)x.__webglDepthbuffer[P]=s.createRenderbuffer(),it(x.__webglDepthbuffer[P],y,!1);else{let R=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,W=x.__webglDepthbuffer[P];s.bindRenderbuffer(s.RENDERBUFFER,W),s.framebufferRenderbuffer(s.FRAMEBUFFER,R,s.RENDERBUFFER,W)}}else if(y.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=s.createRenderbuffer(),it(x.__webglDepthbuffer,y,!1);else{let R=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,W=x.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,W),s.framebufferRenderbuffer(s.FRAMEBUFFER,R,s.RENDERBUFFER,W)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ct(y,x,E){let P=n.get(y);x!==void 0&&ve(P.__webglFramebuffer,y,y.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),E!==void 0&&lt(y)}function bt(y){let x=y.texture,E=n.get(y),P=n.get(x);y.addEventListener("dispose",F),D(y);let R=y.textures,W=y.isWebGLCubeRenderTarget===!0,V=R.length>1;if(V||(P.__webglTexture===void 0&&(P.__webglTexture=s.createTexture()),P.__version=x.version,o.memory.textures++),W){E.__webglFramebuffer=[];for(let G=0;G<6;G++)if(x.mipmaps.length>0){E.__webglFramebuffer[G]=[];for(let z=0;z<x.mipmaps.length;z++)E.__webglFramebuffer[G][z]=s.createFramebuffer()}else E.__webglFramebuffer[G]=s.createFramebuffer()}else{if(x.mipmaps.length>0){E.__webglFramebuffer=[];for(let G=0;G<x.mipmaps.length;G++)E.__webglFramebuffer[G]=s.createFramebuffer()}else E.__webglFramebuffer=s.createFramebuffer();if(V)for(let G=0,z=R.length;G<z;G++){let ee=n.get(R[G]);ee.__webglTexture===void 0&&(ee.__webglTexture=s.createTexture(),o.memory.textures++)}if(y.samples>0&&Se(y)===!1){E.__webglMultisampledFramebuffer=s.createFramebuffer(),E.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,E.__webglMultisampledFramebuffer);for(let G=0;G<R.length;G++){let z=R[G];E.__webglColorRenderbuffer[G]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,E.__webglColorRenderbuffer[G]);let ee=r.convert(z.format,z.colorSpace),q=r.convert(z.type),L=T(z.internalFormat,ee,q,z.normalized,z.colorSpace,y.isXRRenderTarget===!0),Y=Ut(y);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,L,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+G,s.RENDERBUFFER,E.__webglColorRenderbuffer[G])}s.bindRenderbuffer(s.RENDERBUFFER,null),y.depthBuffer&&(E.__webglDepthRenderbuffer=s.createRenderbuffer(),it(E.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(W){t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture),Je(s.TEXTURE_CUBE_MAP,x);for(let G=0;G<6;G++)if(x.mipmaps.length>0)for(let z=0;z<x.mipmaps.length;z++)ve(E.__webglFramebuffer[G][z],y,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+G,z);else ve(E.__webglFramebuffer[G],y,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);b(x)?S(s.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(V){for(let G=0,z=R.length;G<z;G++){let ee=R[G],q=n.get(ee),L=s.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(L=y.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(L,q.__webglTexture),Je(L,ee),ve(E.__webglFramebuffer,y,ee,s.COLOR_ATTACHMENT0+G,L,0),b(ee)&&S(L)}t.unbindTexture()}else{let G=s.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(G=y.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(G,P.__webglTexture),Je(G,x),x.mipmaps.length>0)for(let z=0;z<x.mipmaps.length;z++)ve(E.__webglFramebuffer[z],y,x,s.COLOR_ATTACHMENT0,G,z);else ve(E.__webglFramebuffer,y,x,s.COLOR_ATTACHMENT0,G,0);b(x)?S(G):x.mipmaps.length>0&&s.texParameteri(G,s.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}y.depthBuffer&&lt(y)}function Z(y){let x=y.textures;for(let E=0,P=x.length;E<P;E++){let R=x[E];if(b(R)&&R.mipmapsAutoUpdate===!0){let W=A(y),V=n.get(R).__webglTexture;t.bindTexture(W,V),S(W),t.unbindTexture()}}}let Tt=[];function ut(y){if(y.samples>0){if(Se(y)===!1){let x=y.textures,E=y.width,P=y.height,R=s.COLOR_BUFFER_BIT,W=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,V=n.get(y),G=x.length>1;if(G)for(let ee=0;ee<x.length;ee++)t.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ee,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,V.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ee,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,V.__webglMultisampledFramebuffer),y.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,V.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,V.__webglFramebuffer);for(let ee=0;ee<x.length;ee++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(R|=s.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(R|=s.STENCIL_BUFFER_BIT)),G){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,V.__webglColorRenderbuffer[ee]);let q=n.get(x[ee]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,q,0)}s.blitFramebuffer(0,0,E,P,0,0,E,P,R,s.NEAREST),l===!0&&(Tt.length=0,Tt.push(s.COLOR_ATTACHMENT0+ee),y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&Tt.push(W),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Tt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),G)for(let ee=0;ee<x.length;ee++){t.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ee,s.RENDERBUFFER,V.__webglColorRenderbuffer[ee]);let q=n.get(x[ee]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,V.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ee,s.TEXTURE_2D,q,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,V.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&l){let x=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[x])}}}function Ut(y){return Math.min(i.maxSamples,y.samples)}function Se(y){let x=n.get(y);return y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Xt(y){let x=o.render.frame;h.get(y)!==x&&(h.set(y,x),y.update())}function Ke(y,x){let E=y.colorSpace,P=y.format,R=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||E!==Yo&&E!==vi&&(dt.getTransfer(E)===Ct?(P!==_n||R!==Gn)&&Ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",E)),x}function H(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=je,this.resetTextureUnits=oe,this.getTextureUnits=Me,this.setTextureUnits=Ne,this.setTexture2D=Te,this.setTexture2DArray=Ue,this.setTexture3D=Xe,this.setTextureCube=Re,this.rebindTextures=ct,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Se,this.dispose=$}function C_(s,e){function t(n,i=vi){let r,o=dt.getTransfer(i);if(n===Gn)return s.UNSIGNED_BYTE;if(n===bc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===wc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===kd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===zd)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fd)return s.BYTE;if(n===Bd)return s.SHORT;if(n===co)return s.UNSIGNED_SHORT;if(n===Mc)return s.INT;if(n===ui)return s.UNSIGNED_INT;if(n===on)return s.FLOAT;if(n===Qn)return s.HALF_FLOAT;if(n===Gd)return s.ALPHA;if(n===Vd)return s.RGB;if(n===_n)return s.RGBA;if(n===Li)return s.DEPTH_COMPONENT;if(n===Fi)return s.DEPTH_STENCIL;if(n===uo)return s.RED;if(n===Aa)return s.RED_INTEGER;if(n===Is)return s.RG;if(n===Ec)return s.RG_INTEGER;if(n===Tc)return s.RGBA_INTEGER;if(n===Ra||n===Ca||n===Ia||n===Pa)if(o===Ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ac||n===Rc||n===Cc||n===Ic)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pc||n===Lc||n===Dc||n===Nc||n===Uc||n===La||n===Oc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pc||n===Lc)return o===Ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Dc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Nc)return r.COMPRESSED_R11_EAC;if(n===Uc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===La)return r.COMPRESSED_RG11_EAC;if(n===Oc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fc||n===Bc||n===kc||n===zc||n===Gc||n===Vc||n===Hc||n===Wc||n===Xc||n===qc||n===Yc||n===Zc||n===Kc||n===$c)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$c)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jc||n===jc||n===Qc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Jc)return o===Ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===eu||n===tu||n===Da||n===nu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===eu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var hE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dE=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Em=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ia(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new vn({vertexShader:hE,fragmentShader:dE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new qr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tm=class extends $n{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,m=null,f=null,_=typeof XRWebGLBinding<"u",p=new Em,g={},v=t.getContextAttributes(),b=null,S=null,A=[],T=[],M=new ae,w=null,D=null,C=new sn;C.viewport=new rt;let B=new sn;B.viewport=new rt;let F=[C,B],k=new pc,X=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ce){let Te=A[ce];return Te===void 0&&(Te=new Br,A[ce]=Te),Te.getTargetRaySpace()},this.getControllerGrip=function(ce){let Te=A[ce];return Te===void 0&&(Te=new Br,A[ce]=Te),Te.getGripSpace()},this.getHand=function(ce){let Te=A[ce];return Te===void 0&&(Te=new Br,A[ce]=Te),Te.getHandSpace()};function te(ce){let Te=T.indexOf(ce.inputSource);if(Te===-1)return;let Ue=A[Te];Ue!==void 0&&(Ue.update(ce.inputSource,ce.frame,c||o),Ue.dispatchEvent({type:ce.type,data:ce.inputSource}))}function J(){i.removeEventListener("select",te),i.removeEventListener("selectstart",te),i.removeEventListener("selectend",te),i.removeEventListener("squeeze",te),i.removeEventListener("squeezestart",te),i.removeEventListener("squeezeend",te),i.removeEventListener("end",J),i.removeEventListener("inputsourceschange",le);for(let ce=0;ce<A.length;ce++){let Te=T[ce];Te!==null&&(T[ce]=null,A[ce].disconnect(Te))}X=null,$=null,p.reset();for(let ce in g)delete g[ce];if(e.setRenderTarget(b),m=null,d=null,u=null,i=null,S=null,je.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(M.width,M.height,!1),D!==null){let ce=D.camera;ce.fov=D.fov,ce.zoom=D.zoom,ce.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ce){r=ce,n.isPresenting===!0&&Ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ce){a=ce,n.isPresenting===!0&&Ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ce){c=ce},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(ce){if(i=ce,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",te),i.addEventListener("selectstart",te),i.addEventListener("selectend",te),i.addEventListener("squeeze",te),i.addEventListener("squeezestart",te),i.addEventListener("squeezeend",te),i.addEventListener("end",J),i.addEventListener("inputsourceschange",le),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(M),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ue=null,Xe=null,Re=null;v.depth&&(Re=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ue=v.stencil?Fi:Li,Xe=v.stencil?cr:ui);let We={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(We),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new fn(d.textureWidth,d.textureHeight,{format:_n,type:Gn,depthTexture:new $i(d.textureWidth,d.textureHeight,Xe,void 0,void 0,void 0,void 0,void 0,void 0,Ue),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ue={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(i,t,Ue),i.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new fn(m.framebufferWidth,m.framebufferHeight,{format:_n,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),je.setContext(i),je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function le(ce){for(let Te=0;Te<ce.removed.length;Te++){let Ue=ce.removed[Te],Xe=T.indexOf(Ue);Xe>=0&&(T[Xe]=null,A[Xe].disconnect(Ue))}for(let Te=0;Te<ce.added.length;Te++){let Ue=ce.added[Te],Xe=T.indexOf(Ue);if(Xe===-1){for(let We=0;We<A.length;We++)if(We>=T.length){T.push(Ue),Xe=We;break}else if(T[We]===null){T[We]=Ue,Xe=We;break}if(Xe===-1)break}let Re=A[Xe];Re&&Re.connect(Ue)}}function ne(ce,Te){Te===null?ce.matrixWorld.copy(ce.matrix):ce.matrixWorld.multiplyMatrices(Te.matrixWorld,ce.matrix),ce.matrixWorldInverse.copy(ce.matrixWorld).invert()}this.updateCamera=function(ce){if(i===null)return;let Te=ce.near,Ue=ce.far;p.texture!==null&&(p.depthNear>0&&(Te=p.depthNear),p.depthFar>0&&(Ue=p.depthFar)),k.near=B.near=C.near=Te,k.far=B.far=C.far=Ue,(X!==k.near||$!==k.far)&&(i.updateRenderState({depthNear:k.near,depthFar:k.far}),X=k.near,$=k.far),k.layers.mask=ce.layers.mask|6,C.layers.mask=k.layers.mask&-5,B.layers.mask=k.layers.mask&-3;let Xe=ce.parent,Re=k.cameras;ne(k,Xe);for(let We=0;We<Re.length;We++)ne(Re[We],Xe);k.projectionMatrix.copy(C.projectionMatrix),k.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&ce.isPerspectiveCamera&&(D={camera:ce,fov:ce.fov,zoom:ce.zoom}),oe(ce,k,Xe)};function oe(ce,Te,Ue){Ue===null?ce.matrix.copy(Te.matrixWorld):(ce.matrix.copy(Ue.matrixWorld),ce.matrix.invert(),ce.matrix.multiply(Te.matrixWorld)),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.updateMatrixWorld(!0),ce.projectionMatrix.copy(Te.projectionMatrix),ce.projectionMatrixInverse.copy(Te.projectionMatrixInverse),ce.isPerspectiveCamera&&(ce.fov=Dr*2*Math.atan(1/ce.projectionMatrix.elements[5]),ce.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(ce){l=ce,d!==null&&(d.fixedFoveation=ce),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ce)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(k)},this.getCameraTexture=function(ce){return g[ce]};let Me=null;function Ne(ce,Te){if(h=Te.getViewerPose(c||o),f=Te,h!==null){let Ue=h.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let Xe=!1;Ue.length!==k.cameras.length&&(k.cameras.length=0,Xe=!0);for(let Ze=0;Ze<Ue.length;Ze++){let Je=Ue[Ze],_t=null;if(m!==null)_t=m.getViewport(Je);else{let ye=u.getViewSubImage(d,Je);_t=ye.viewport,Ze===0&&(e.setRenderTargetTextures(S,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(S))}let he=F[Ze];he===void 0&&(he=new sn,he.layers.enable(Ze),he.viewport=new rt,F[Ze]=he),he.matrix.fromArray(Je.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(Je.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(_t.x,_t.y,_t.width,_t.height),Ze===0&&(k.matrix.copy(he.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Xe===!0&&k.cameras.push(he)}let Re=i.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let Ze=u.getDepthInformation(Ue[0]);Ze&&Ze.isValid&&Ze.texture&&p.init(Ze,i.renderState)}if(Re&&Re.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let Ze=0;Ze<Ue.length;Ze++){let Je=Ue[Ze].camera;if(Je){let _t=g[Je];_t||(_t=new ia,g[Je]=_t);let he=u.getCameraImage(Je);_t.sourceTexture=he}}}}for(let Ue=0;Ue<A.length;Ue++){let Xe=T[Ue],Re=A[Ue];Xe!==null&&Re!==void 0&&Re.update(Xe,Te,c||o)}Me&&Me(ce,Te),Te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Te}),f=null}let je=new y_;je.setAnimationLoop(Ne),this.setAnimationLoop=function(ce){Me=ce},this.dispose=function(){}}},fE=new qe,I_=new st;I_.set(-1,0,0,0,1,0,0,0,1);function pE(s,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,dm(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function i(p,g,v,b,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&m(p,g,S)):g.isMeshMatcapMaterial?(r(p,g),f(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,v,b):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===mn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===mn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=e.get(g),b=v.envMap,S=v.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(fE.makeRotationFromEuler(S)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(I_),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,v,b){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=b*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function m(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===mn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function f(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let v=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function mE(s,e,t,n){let i={},r={};function o(v,b){let S=b.program;n.uniformBlockBinding(v,S,i[v.id])}function a(v,b){let S=i[v.id];S===void 0&&(f(v),S=l(v),i[v.id]=S,v.addEventListener("dispose",p));let A=b.program;n.updateUBOMapping(v,A);let T=e.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let b=s.createBuffer(),S=v.__size,A=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,S,A),s.bindBuffer(s.UNIFORM_BUFFER,null),b}function c(v){let b=i[v.id],S=v.uniforms,A=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let T=0,M=S.length;T<M;T++){let w=S[T];if(Array.isArray(w))for(let D=0,C=w.length;D<C;D++)h(w[D],T,D,A);else h(w,T,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,b,S,A){if(d(v,b,S,A)===!0){let T=v.__offset,M=v.value;if(Array.isArray(M)){let w=0;for(let D=0;D<M.length;D++){let C=M[D],B=_(C,!0);u(C,v.__data,w),w+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else u(M,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,v.__data)}}function u(v,b,S){typeof v=="number"||typeof v=="boolean"?b[S]=v:v.isMatrix3?(b[S]=v.elements[0],b[S+1]=v.elements[1],b[S+2]=v.elements[2],b[S+3]=0,b[S+4]=v.elements[3],b[S+5]=v.elements[4],b[S+6]=v.elements[5],b[S+7]=0,b[S+8]=v.elements[6],b[S+9]=v.elements[7],b[S+10]=v.elements[8],b[S+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-S),S):v.toArray(b,S)}function d(v,b,S,A){let T=v.value,M=b+"_"+S;if(Array.isArray(T)){A[M]===void 0&&(A[M]=[]);let w=A[M],D=!1;for(let C=0;C<T.length;C++)m(T[C],w,C)===!0&&(D=!0);return D}return m(T,A,M)}function m(v,b,S){if(b[S]===void 0)return typeof v=="number"||typeof v=="boolean"?b[S]=v:ArrayBuffer.isView(v)?b[S]=v.slice():b[S]=v.clone(),!0;{let A=b[S];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return b[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function f(v){let b=v.uniforms,S=0,A=16;for(let M=0,w=b.length;M<w;M++){let D=Array.isArray(b[M])?b[M]:[b[M]];for(let C=0,B=D.length;C<B;C++){let F=D[C],k=Array.isArray(F.value)?F.value:[F.value],X=Array.isArray(b[M])||Array.isArray(F.value),$=S;for(let J=0,le=k.length;J<le;J++){let ne=k[J],oe=_(ne,X),Me=S%A,Ne=Me%oe.boundary,je=Me+Ne;S+=Ne,je!==0&&A-je<oe.storage&&(S+=A-je),J===0&&($=S),S+=oe.storage}let te=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new te((S-$)/Float32Array.BYTES_PER_ELEMENT),F.__offset=$}}let T=S%A;return T>0&&(S+=A-T),v.__size=S,v.__cache={},this}function _(v,b){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Ce("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(v){let b=v.target;b.removeEventListener("dispose",p),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function g(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:o,update:a,dispose:g}}var gE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ss=null;function xE(){return ss===null&&(ss=new kn(gE,16,16,Is,Qn),ss.name="DFG_LUT",ss.minFilter=Ot,ss.magFilter=Ot,ss.wrapS=xn,ss.wrapT=xn,ss.generateMipmaps=!1,ss.needsUpdate=!0),ss}var Am=class{constructor(e={}){let{canvas:t=am(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:m=Gn}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let _=m,p=new Set([Tc,Ec,Aa]),g=new Set([Gn,ui,co,cr,bc,wc]),v=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,T=null,M=[],w=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,B=!1,F=null,k=null,X=null,$=null;this._outputColorSpace=nn;let te=0,J=0,le=null,ne=-1,oe=null,Me=new rt,Ne=new rt,je=null,ce=new Ie(0),Te=0,Ue=t.width,Xe=t.height,Re=1,We=null,Nt=null,Ze=new rt(0,0,Ue,Xe),Je=new rt(0,0,Ue,Xe),_t=!1,he=new Ki,ye=new ea,_e=!1,Oe=!1,ve=new qe,it=new N,He=new rt,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function bt(){return le===null?Re:1}let Z=n;function Tt(I,K){return t.getContext(I,K)}let ut,Ut,Se,Xt,Ke,H,y,x,E,P,R,W,V,G,z,ee,q,L,Y,ie,re,pe,fe;try{let I={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ke,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",xe,!1),Z===null){let K="webgl2";if(Z=Tt(K,I),Z===null)throw Tt(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Le()}catch(I){throw t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),ze("WebGLRenderer: "+I.message),I}function Le(){ut=new Cb(Z),ut.init(),re=new C_(Z,ut),Ut=new _b(Z,ut,e,re),Se=new cE(Z,ut),Ut.reversedDepthBuffer&&d&&Se.buffers.depth.setReversed(!0),k=Z.createFramebuffer(),X=Z.createFramebuffer(),$=Z.createFramebuffer(),Xt=new Lb(Z),Ke=new Kw,H=new uE(Z,ut,Se,Ke,Ut,re,Xt),y=new Rb(C),x=new P1(Z),pe=new gb(Z,x),E=new Ib(Z,x,Xt,pe),P=new Nb(Z,E,x,pe,Xt),L=new Db(Z,Ut,H),z=new yb(Ke),R=new Zw(C,y,ut,Ut,pe,z),W=new pE(C,Ke),V=new Jw,G=new iE(ut),q=new mb(C,y,Se,P,f,l),ee=new lE(C,P,Ut),fe=new mE(Z,Xt,Ut,Se),Y=new xb(Z,ut,Xt),ie=new Pb(Z,ut,Xt),Xt.programs=R.programs,C.capabilities=Ut,C.extensions=ut,C.properties=Ke,C.renderLists=V,C.shadowMap=ee,C.state=Se,C.info=Xt}_!==Gn&&(D=new Ob(_,t.width,t.height,a,i,r));let de=new Tm(C,Z);this.xr=de,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let I=ut.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=ut.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return Re},this.setPixelRatio=function(I){I===void 0||I===Re||(Re=I,this.setSize(Ue,Xe,!1))},this.getSize=function(I){return I.set(Ue,Xe)},this.setSize=function(I,K,se=!0){if(de.isPresenting){Ce("WebGLRenderer: Can't change size while VR device is presenting.");return}Ue=I,Xe=K,t.width=Math.floor(I*Re),t.height=Math.floor(K*Re),se===!0&&(t.style.width=I+"px",t.style.height=K+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,I,K)},this.getDrawingBufferSize=function(I){return I.set(Ue*Re,Xe*Re).floor()},this.setDrawingBufferSize=function(I,K,se){Ue=I,Xe=K,Re=se,t.width=Math.floor(I*se),t.height=Math.floor(K*se),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,I,K)},this.setEffects=function(I){if(_===Gn){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let K=0;K<I.length;K++)if(I[K].isOutputPass===!0){Ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(Me)},this.getViewport=function(I){return I.copy(Ze)},this.setViewport=function(I,K,se,j){I.isVector4?Ze.set(I.x,I.y,I.z,I.w):Ze.set(I,K,se,j),Se.viewport(Me.copy(Ze).multiplyScalar(bt()).round())},this.getScissor=function(I){return I.copy(Je)},this.setScissor=function(I,K,se,j){I.isVector4?Je.set(I.x,I.y,I.z,I.w):Je.set(I,K,se,j),Se.scissor(Ne.copy(Je).multiplyScalar(bt()).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(I){Se.setScissorTest(_t=I)},this.setOpaqueSort=function(I){We=I},this.setTransparentSort=function(I){Nt=I},this.getClearColor=function(I){return I.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor(...arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha(...arguments)},this.clear=function(I=!0,K=!0,se=!0){let j=0;if(I){let Q=!1;if(le!==null){let be=le.texture.format;Q=p.has(be)}if(Q){let be=le.texture.type,Fe=g.has(be),we=q.getClearColor(),De=q.getClearAlpha(),Ye=we.r,nt=we.g,yt=we.b;Fe?(v[0]=Ye,v[1]=nt,v[2]=yt,v[3]=De,Z.clearBufferuiv(Z.COLOR,0,v)):(b[0]=Ye,b[1]=nt,b[2]=yt,b[3]=De,Z.clearBufferiv(Z.COLOR,0,b))}else j|=Z.COLOR_BUFFER_BIT}K&&(j|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(j|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&Z.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),F=I},this.dispose=function(){t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),D!==null&&D.dispose(),q.dispose(),V.dispose(),G.dispose(),H.dispose(),Ke.dispose(),y.dispose(),P.dispose(),E.dispose(),pe.dispose(),fe.dispose(),R.dispose(),de.dispose(),de.removeEventListener("sessionstart",pi),de.removeEventListener("sessionend",Bs),ps.stop()};function ke(I){I.preventDefault(),$o("WebGLRenderer: Context Lost."),B=!0}function Pe(){$o("WebGLRenderer: Context Restored."),B=!1;let I=Xt.autoReset,K=ee.enabled,se=ee.autoUpdate,j=ee.needsUpdate,Q=ee.type;Le(),Xt.autoReset=I,ee.enabled=K,ee.autoUpdate=se,ee.needsUpdate=j,ee.type=Q}function xe(I){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function $e(I){let K=I.target;K.removeEventListener("dispose",$e),pt(K)}function pt(I){qt(I),Ke.remove(I)}function qt(I){let K=Ke.get(I).programs;K!==void 0&&(K.forEach(function(se){R.releaseProgram(se)}),(I.isShaderMaterial||I.isNodeMaterial)&&R.releaseShaderCache(I))}this.renderBufferDirect=function(I,K,se,j,Q,be){K===null&&(K=lt);let Fe=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,we=My(I,K,se,j,Q);Se.setMaterial(j,Fe);let De=se.index,Ye=1;if(j.wireframe===!0){if(De=E.getWireframeAttribute(se),De===void 0)return;Ye=2}let nt=se.drawRange,yt=se.attributes.position,Ve=nt.start*Ye,ht=(nt.start+nt.count)*Ye;be!==null&&(Ve=Math.max(Ve,be.start*Ye),ht=Math.min(ht,(be.start+be.count)*Ye)),De!==null?(Ve=Math.max(Ve,0),ht=Math.min(ht,De.count)):yt!=null&&(Ve=Math.max(Ve,0),ht=Math.min(ht,yt.count));let Zt=ht-Ve;if(Zt<0||Zt===1/0)return;pe.setup(Q,j,we,se,De);let kt,Bt=Y;if(De!==null&&(kt=x.get(De),Bt=ie,Bt.setIndex(kt)),Q.isMesh)j.wireframe===!0?(Se.setLineWidth(j.wireframeLinewidth*bt()),Bt.setMode(Z.LINES)):Bt.setMode(Z.TRIANGLES);else if(Q.isLine){let An=j.linewidth;An===void 0&&(An=1),Se.setLineWidth(An*bt()),Q.isLineSegments?Bt.setMode(Z.LINES):Q.isLineLoop?Bt.setMode(Z.LINE_LOOP):Bt.setMode(Z.LINE_STRIP)}else Q.isPoints?Bt.setMode(Z.POINTS):Q.isSprite&&Bt.setMode(Z.TRIANGLES);if(Q.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))Bt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let An=Q._multiDrawStarts,Be=Q._multiDrawCounts,Fn=Q._multiDrawCount,Rt=De?x.get(De).bytesPerElement:1,xr=Ke.get(j).currentProgram.getUniforms();for(let Rn=0;Rn<Fn;Rn++)xr.setValue(Z,"_gl_DrawID",Rn),Bt.render(An[Rn]/Rt,Be[Rn])}else if(Q.isInstancedMesh)Bt.renderInstances(Ve,Zt,Q.count);else if(se.isInstancedBufferGeometry){let An=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Be=Math.min(se.instanceCount,An);Bt.renderInstances(Ve,Zt,Be)}else Bt.render(Ve,Zt)};function Wn(I,K,se,j){F!==null&&I.isNodeMaterial&&F.setObject(j,I),_e===!0&&z.setState(I,se,!1),I.transparent===!0&&I.side===an&&I.forceSinglePass===!1?(I.side=mn,I.needsUpdate=!0,Ka(I,K,j),I.side=Cs,I.needsUpdate=!0,Ka(I,K,j),I.side=an):Ka(I,K,j)}this.compile=function(I,K,se=null){se===null&&(se=I),F!==null&&F.renderStart(I,K,se),T=G.get(se),T.init(K),w.push(T),se.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(T.pushLight(Q),Q.castShadow&&T.pushShadow(Q))}),I!==se&&I.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(T.pushLight(Q),Q.castShadow&&T.pushShadow(Q))}),T.setupLights(),F!==null&&F.updateLights(T.state.lightsArray),Oe=this.localClippingEnabled,_e=z.init(this.clippingPlanes,Oe),_e===!0&&z.setGlobalState(this.clippingPlanes,K),F!==null&&ee.render(T.state.shadowsArray,se,K);let j=new Set;return I.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let be=Q.material;if(be)if(Array.isArray(be))for(let Fe=0;Fe<be.length;Fe++){let we=be[Fe];Wn(we,se,K,Q),j.add(we)}else Wn(be,se,K,Q),j.add(be)}),T=w.pop(),F!==null&&F.renderEnd(),j},this.compileAsync=function(I,K,se=null){let j=this.compile(I,K,se);return new Promise(Q=>{function be(){if(j.forEach(function(Fe){let De=Ke.get(Fe).currentProgram;(De===void 0||De.isReady())&&j.delete(Fe)}),j.size===0){Q(I);return}setTimeout(be,10)}ut.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let On=null;function si(I){On&&On(I)}function pi(){ps.stop()}function Bs(){ps.start()}let ps=new y_;ps.setAnimationLoop(si),typeof self<"u"&&ps.setContext(self),this.setAnimationLoop=function(I){On=I,de.setAnimationLoop(I),I===null?ps.stop():ps.start()},de.addEventListener("sessionstart",pi),de.addEventListener("sessionend",Bs),this.render=function(I,K){if(K!==void 0&&K.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;F!==null&&F.renderStart(I,K);let se=de.enabled===!0&&de.isPresenting===!0,j=D!==null&&(le===null||se)&&D.begin(C,le);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(K),K=de.getCamera()),I.isScene===!0&&I.onBeforeRender(C,I,K,le),T=G.get(I,w.length),T.init(K),T.state.textureUnits=H.getTextureUnits(),w.push(T),ve.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?ye.setFromArrayCamera(K):he.setFromProjectionMatrix(ve,Yn,K.reversedDepth),Oe=this.localClippingEnabled,_e=z.init(this.clippingPlanes,Oe),A=V.get(I,M.length),A.init(),M.push(A),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let Fe=C.xr.getDepthSensingMesh();Fe!==null&&Za(Fe,K,-1/0,C.sortObjects)}Za(I,K,0,C.sortObjects),A.finish(),F!==null&&F.updateLights(T.state.lightsArray),C.sortObjects===!0&&A.sort(We,Nt),ct=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,ct&&q.addToRenderList(A,I),this.info.autoReset===!0&&this.info.reset(),_e===!0&&z.beginShadows();let Q=T.state.shadowsArray;if(ee.render(Q,I,K),_e===!0&&z.endShadows(),(j&&D.hasRenderPass())===!1){let Fe=A.opaque,we=A.transmissive;if(T.setupLights(),K.isArrayCamera){let De=K.cameras;if(we.length>0)for(let Ye=0,nt=De.length;Ye<nt;Ye++){let yt=De[Ye];S0(Fe,we,I,yt)}ct&&q.render(I);for(let Ye=0,nt=De.length;Ye<nt;Ye++){let yt=De[Ye];bu(A,I,yt,yt.viewport)}}else we.length>0&&S0(Fe,we,I,K),ct&&q.render(I),bu(A,I,K)}le!==null&&J===0&&(H.updateMultisampleRenderTarget(le),H.updateRenderTargetMipmap(le)),j&&D.end(C),I.isScene===!0&&I.onAfterRender(C,I,K),pe.resetDefaultState(),ne=-1,oe=null,w.pop(),w.length>0?(T=w[w.length-1],H.setTextureUnits(T.state.textureUnits),_e===!0&&z.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,M.pop(),M.length>0?A=M[M.length-1]:A=null,F!==null&&F.renderEnd()};function Za(I,K,se,j){if(I.visible===!1)return;if(I.layers.test(K.layers)){if(I.isGroup)se=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(K);else if(I.isLight)T.pushLight(I),I.castShadow&&T.pushShadow(I);else if(I.isSprite){let Fe=K.isArrayCamera?ye:he;if(!I.frustumCulled||I.intersectsFrustum(Fe)){j&&He.setFromMatrixPosition(I.matrixWorld).applyMatrix4(ve);let we=P.update(I),De=I.material;De.visible&&A.push(I,we,De,se,He.z,null,K)}}else if(I.isMesh||I.isLine||I.isPoints){let Fe=K.isArrayCamera?ye:he;if(!I.frustumCulled||I.intersectsFrustum(Fe)){let we=P.update(I),De=I.material;if(j&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),He.copy(I.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),He.copy(we.boundingSphere.center)),He.applyMatrix4(I.matrixWorld).applyMatrix4(ve)),Array.isArray(De)){let Ye=we.groups;for(let nt=0,yt=Ye.length;nt<yt;nt++){let Ve=Ye[nt],ht=De[Ve.materialIndex];ht&&ht.visible&&A.push(I,we,ht,se,He.z,Ve,K)}}else De.visible&&A.push(I,we,De,se,He.z,null,K)}}}let be=I.children;for(let Fe=0,we=be.length;Fe<we;Fe++)Za(be[Fe],K,se,j)}function bu(I,K,se,j){let{opaque:Q,transmissive:be,transparent:Fe}=I;T.setupLightsView(se),_e===!0&&z.setGlobalState(C.clippingPlanes,se),j&&Se.viewport(Me.copy(j)),Q.length>0&&wu(Q,K,se),be.length>0&&wu(be,K,se),Fe.length>0&&wu(Fe,K,se),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function S0(I,K,se,j){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[j.id]===void 0){let Ve=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[j.id]=new fn(1,1,{generateMipmaps:!0,type:Ve?Qn:Gn,minFilter:jn,samples:Math.max(4,Ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let be=T.state.transmissionRenderTarget[j.id],Fe=j.viewport||Me;be.setSize(Fe.z*C.transmissionResolutionScale,Fe.w*C.transmissionResolutionScale);let we=C.getRenderTarget(),De=C.getActiveCubeFace(),Ye=C.getActiveMipmapLevel();C.setRenderTarget(be),C.getClearColor(ce),Te=C.getClearAlpha(),Te<1&&C.setClearColor(16777215,.5),C.clear(),ct&&q.render(se);let nt=C.toneMapping;C.toneMapping=Oi;let yt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),T.setupLightsView(j),_e===!0&&z.setGlobalState(C.clippingPlanes,j),wu(I,se,j),H.updateMultisampleRenderTarget(be),H.updateRenderTargetMipmap(be),ut.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let ht=0,Zt=K.length;ht<Zt;ht++){let kt=K[ht],{object:Bt,geometry:An,material:Be,group:Fn}=kt;if(Be.side===an&&Bt.layers.test(j.layers)){let Rt=Be.side;Be.side=mn,Be.needsUpdate=!0,M0(Bt,se,j,An,Be,Fn),Be.side=Rt,Be.needsUpdate=!0,Ve=!0}}Ve===!0&&(H.updateMultisampleRenderTarget(be),H.updateRenderTargetMipmap(be))}C.setRenderTarget(we,De,Ye),C.setClearColor(ce,Te),yt!==void 0&&(j.viewport=yt),C.toneMapping=nt}function wu(I,K,se){let j=K.isScene===!0?K.overrideMaterial:null;for(let Q=0,be=I.length;Q<be;Q++){let Fe=I[Q],{object:we,geometry:De,group:Ye}=Fe,nt=Fe.material;nt.allowOverride===!0&&j!==null&&(nt=j),we.layers.test(se.layers)&&M0(we,K,se,De,nt,Ye)}}function M0(I,K,se,j,Q,be){F!==null&&Q.isNodeMaterial&&F.setObject(I,Q),I.onBeforeRender(C,K,se,j,Q,be),I.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Q.onBeforeRender(C,K,se,j,I,be),Q.transparent===!0&&Q.side===an&&Q.forceSinglePass===!1?(Q.side=mn,Q.needsUpdate=!0,C.renderBufferDirect(se,K,j,Q,I,be),Q.side=Cs,Q.needsUpdate=!0,C.renderBufferDirect(se,K,j,Q,I,be),Q.side=an):C.renderBufferDirect(se,K,j,Q,I,be),I.onAfterRender(C,K,se,j,Q,be)}function b0(I){let K=0;for(let se of I)se.texture!==null&&K++;return K}function Ka(I,K,se){K.isScene!==!0&&(K=lt);let j=Ke.get(I),Q=T.state.lights,be=T.state.shadowsArray,Fe=Q.state.version,we=R.getParameters(I,Q.state,be,K,se,T.state.lightProbeGridArray),De=R.getProgramCacheKey(we),Ye=j.programs;j.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?K.environment:null,j.fog=K.fog;let nt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;j.envMap=y.get(I.envMap||j.environment,nt),j.envMapRotation=j.environment!==null&&I.envMap===null?K.environmentRotation:I.envMapRotation,Ye===void 0&&(I.addEventListener("dispose",$e),Ye=new Map,j.programs=Ye,j.programVariants=new Map);let yt=Ye.get(De);if(yt!==void 0){if(j.currentProgram===yt&&j.lightsStateVersion===Fe)return E0(I,we),yt}else we.uniforms=R.getUniforms(I),F!==null&&I.isNodeMaterial&&F.build(I,se,we),I.onBeforeCompile(we,C),yt=R.acquireProgram(we,De),Ye.set(De,yt),j.uniforms=we.uniforms;let Ve=j.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ve.clippingPlanes=z.uniform),E0(I,we),j.needsLights=wy(I),j.lightsStateVersion=Fe,j.needsLights&&(Ve.ambientLightColor.value=Q.state.ambient,Ve.sunLights.value=Q.state.sun,Ve.sunLightShadows.value=Q.state.sunShadow,Ve.directionalLights.value=Q.state.directional,Ve.directionalLightShadows.value=Q.state.directionalShadow,Ve.spotLights.value=Q.state.spot,Ve.spotLightShadows.value=Q.state.spotShadow,Ve.rectAreaLights.value=Q.state.rectArea,Ve.ltc_1.value=Q.state.rectAreaLTC1,Ve.ltc_2.value=Q.state.rectAreaLTC2,Ve.pointLights.value=Q.state.point,Ve.pointLightShadows.value=Q.state.pointShadow,Ve.hemisphereLights.value=Q.state.hemi,Ve.sunShadowMatrix.value=Q.state.sunShadowMatrix,Ve.sunShadowCascade.value=Q.state.sunShadowCascade,Ve.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ve.spotLightMatrix.value=Q.state.spotLightMatrix,Ve.spotLightMap.value=Q.state.spotLightMap,Ve.pointShadowMatrix.value=Q.state.pointShadowMatrix),j.numLightProbeGrids=b0(T.state.lightProbeGridArray),j.currentProgram=yt,j.uniformsList=null,yt}function Sy(I,K,se,j,Q){let be=Ke.get(I),Fe=be.currentProgram.id+","+j+","+Q,we=be.programVariants.get(Fe);return we===void 0?(we=Ka(I,K,se),be.programVariants.set(Fe,we)):(be.currentProgram=we,be.uniformsList=null,be.outputColorSpace=j,be.toneMapping=Q),we}function w0(I){if(I.uniformsList===null){let K=I.currentProgram.getUniforms();I.uniformsList=Na.seqWithValue(K.seq,I.uniforms)}return I.uniformsList}function E0(I,K){let se=Ke.get(I);se.outputColorSpace=K.outputColorSpace,se.batching=K.batching,se.batchingColor=K.batchingColor,se.instancing=K.instancing,se.instancingColor=K.instancingColor,se.instancingMorph=K.instancingMorph,se.skinning=K.skinning,se.morphTargets=K.morphTargets,se.morphNormals=K.morphNormals,se.morphColors=K.morphColors,se.morphTargetsCount=K.morphTargetsCount,se.numClippingPlanes=K.numClippingPlanes,se.numIntersection=K.numClipIntersection,se.vertexAlphas=K.vertexAlphas,se.vertexTangents=K.vertexTangents,se.toneMapping=K.toneMapping}function My(I,K,se,j,Q){K.isScene!==!0&&(K=lt),H.resetTextureUnits();let be=K.fog,Fe=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?K.environment:null,we=le===null?C.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:dt.workingColorSpace,De=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Ye=y.get(j.envMap||Fe,De),nt=j.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,yt=!!se.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ve=!!se.morphAttributes.position,ht=!!se.morphAttributes.normal,Zt=!!se.morphAttributes.color,kt=Oi;j.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(kt=C.toneMapping);let Bt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,An=Bt!==void 0?Bt.length:0,Be=Ke.get(j),Fn=T.state.lights;if(_e===!0&&(Oe===!0||I!==oe)){let zt=I===oe&&j.id===ne;z.setState(j,I,zt)}let Rt=!1,xr=!1;j.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==Fn.state.version||Q.isBatchedMesh&&Be.batching===!1||!Q.isBatchedMesh&&Be.batching===!0||Q.isBatchedMesh&&Be.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Be.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Be.instancing===!1||!Q.isInstancedMesh&&Be.instancing===!0||Q.isSkinnedMesh&&Be.skinning===!1||!Q.isSkinnedMesh&&Be.skinning===!0||Q.isInstancedMesh&&Be.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Be.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Be.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Be.instancingMorph===!1&&Q.morphTexture!==null||Be.envMap!==Ye||j.fog===!0&&Be.fog!==be||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==z.numPlanes||Be.numIntersection!==z.numIntersection)||Be.vertexAlphas!==nt||Be.vertexTangents!==yt||Be.morphTargets!==Ve||Be.morphNormals!==ht||Be.morphColors!==Zt||Be.morphTargetsCount!==An||Be.numLightProbeGrids!==b0(T.state.lightProbeGridArray)?Rt=!0:(Be.outputColorSpace!==we||Be.toneMapping!==kt)&&(xr=!0):(Rt=!0,Be.__version=j.version);let Rn=Be.currentProgram;(Rt===!0||xr===!0)&&(Rn=xr===!0?Sy(j,K,Q,we,kt):Ka(j,K,Q),F&&j.isNodeMaterial&&F.onUpdateProgram(j,Rn,Be));let Eu=!1,ks=!1,_r=!1,Et=Rn.getUniforms(),dn=Be.uniforms;if(Se.useProgram(Rn.program)&&(Eu=!0,ks=!0,_r=!0),j.id!==ne&&(ne=j.id,ks=!0),Eu||oe!==I){Se.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Et.setValue(Z,"projectionMatrix",I.projectionMatrix),Et.setValue(Z,"viewMatrix",I.matrixWorldInverse);let tn=Et.map.cameraPosition;tn!==void 0&&tn.setValue(Z,it.setFromMatrixPosition(I.matrixWorld)),Ut.logarithmicDepthBuffer&&Et.setValue(Z,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Et.setValue(Z,"isOrthographic",I.isOrthographicCamera===!0),oe!==I&&(oe=I,ks=!0,_r=!0)}if(Be.needsLights&&(Fn.state.sunShadowMap.length>0&&Et.setValue(Z,"sunShadowMap",Fn.state.sunShadowMap,H),Fn.state.directionalShadowMap.length>0&&Et.setValue(Z,"directionalShadowMap",Fn.state.directionalShadowMap,H),Fn.state.spotShadowMap.length>0&&Et.setValue(Z,"spotShadowMap",Fn.state.spotShadowMap,H),Fn.state.pointShadowMap.length>0&&Et.setValue(Z,"pointShadowMap",Fn.state.pointShadowMap,H)),Q.isSkinnedMesh){Et.setOptional(Z,Q,"bindMatrix"),Et.setOptional(Z,Q,"bindMatrixInverse");let zt=Q.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),Et.setValue(Z,"boneTexture",zt.boneTexture,H))}Q.isBatchedMesh&&(Et.setOptional(Z,Q,"batchingTexture"),Et.setValue(Z,"batchingTexture",Q._matricesTexture,H),Et.setOptional(Z,Q,"batchingIdTexture"),Et.setValue(Z,"batchingIdTexture",Q._indirectTexture,H),Et.setOptional(Z,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Et.setValue(Z,"batchingColorTexture",Q._colorsTexture,H));let wi=se.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&L.update(Q,se,Rn),(ks||Be.receiveShadow!==Q.receiveShadow)&&(Be.receiveShadow=Q.receiveShadow,Et.setValue(Z,"receiveShadow",Q.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&K.environment!==null&&(dn.envMapIntensity.value=K.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=xE()),ks){if(Et.setValue(Z,"toneMappingExposure",C.toneMappingExposure),Be.needsLights&&by(dn,_r),be&&j.fog===!0&&W.refreshFogUniforms(dn,be),W.refreshMaterialUniforms(dn,j,Re,Xe,T.state.transmissionRenderTarget[I.id]),Be.needsLights&&Be.numLightProbeGrids>0){let zt=S,tn=0;for(let Hi of T.state.lightProbeGridArray)Hi.texture!==null&&(zt.textures[tn]=Hi.texture,zt.min[tn]=Hi.boundingBox.min,zt.max[tn]=Hi.boundingBox.max,zt.resolution[tn]=Hi.resolution,zt.intensity[tn]=Hi.intensity,tn++);for(let Hi in zt)zt[Hi].length=tn;dn.probesSH.value=zt.textures,dn.probesMin.value=zt.min,dn.probesMax.value=zt.max,dn.probesResolution.value=zt.resolution,dn.probesIntensity.value=zt.intensity}Na.upload(Z,w0(Be),dn,H)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Na.upload(Z,w0(Be),dn,H),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Et.setValue(Z,"center",Q.center),Et.setValue(Z,"modelViewMatrix",Q.modelViewMatrix),Et.setValue(Z,"normalMatrix",Q.normalMatrix),Et.setValue(Z,"modelMatrix",Q.matrixWorld),j.uniformsGroups!==void 0){let zt=j.uniformsGroups;for(let tn=0,Hi=zt.length;tn<Hi;tn++){let A0=zt[tn];fe.update(A0,Rn),fe.bind(A0,Rn)}}return Rn}function by(I,K){I.ambientLightColor.needsUpdate=K,I.sunLights.needsUpdate=K,I.sunLightShadows.needsUpdate=K,I.directionalLights.needsUpdate=K,I.directionalLightShadows.needsUpdate=K,I.pointLights.needsUpdate=K,I.pointLightShadows.needsUpdate=K,I.spotLights.needsUpdate=K,I.spotLightShadows.needsUpdate=K,I.rectAreaLights.needsUpdate=K,I.hemisphereLights.needsUpdate=K}function wy(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(I,K,se){let j=Ke.get(I);j.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Ke.get(I.texture).__webglTexture=K,Ke.get(I.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:se,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,K){let se=Ke.get(I);se.__webglFramebuffer=K,se.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(I,K=0,se=0){le=I,te=K,J=se;let j=null,Q=!1,be=!1;if(I){let we=Ke.get(I);if(we.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(Z.FRAMEBUFFER,we.__webglFramebuffer),Me.copy(I.viewport),Ne.copy(I.scissor),je=I.scissorTest,Se.viewport(Me),Se.scissor(Ne),Se.setScissorTest(je),ne=-1;return}else if(we.__webglFramebuffer===void 0)H.setupRenderTarget(I);else if(we.__hasExternalTextures)H.rebindTextures(I,Ke.get(I.texture).__webglTexture,Ke.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let nt=I.depthTexture;if(we.__boundDepthTexture!==nt){if(nt!==null&&Ke.has(nt)&&(I.width!==nt.image.width||I.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");H.setupDepthRenderbuffer(I)}}let De=I.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(be=!0);let Ye=Ke.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Ye[K])?j=Ye[K][se]:j=Ye[K],Q=!0):I.samples>0&&H.useMultisampledRTT(I)===!1?j=Ke.get(I).__webglMultisampledFramebuffer:Array.isArray(Ye)?j=Ye[se]:j=Ye,Me.copy(I.viewport),Ne.copy(I.scissor),je=I.scissorTest}else Me.copy(Ze).multiplyScalar(Re).round(),Ne.copy(Je).multiplyScalar(Re).round(),je=_t;if(se!==0&&(j=k),Se.bindFramebuffer(Z.FRAMEBUFFER,j)&&Se.drawBuffers(I,j),Se.viewport(Me),Se.scissor(Ne),Se.setScissorTest(je),Q){let we=Ke.get(I.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+K,we.__webglTexture,se)}else if(be){let we=K;for(let De=0;De<I.textures.length;De++){let Ye=Ke.get(I.textures[De]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+De,Ye.__webglTexture,se,we)}}else if(I!==null&&se!==0){let we=Ke.get(I.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,we.__webglTexture,se)}ne=-1};function T0(I){let K=Ke.get(I);return(K.__readFormat!==I.format||K.__readType!==I.type)&&(K.__readFormat=I.format,K.__readType=I.type,K.__formatReadable=Ut.textureFormatReadable(I.format),K.__typeReadable=Ut.textureTypeReadable(I.type)),K}this.readRenderTargetPixels=function(I,K,se,j,Q,be,Fe,we=0){if(!(I&&I.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Ke.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Fe!==void 0&&(De=De[Fe]),Array.isArray(De)&&(De=De[0]),De){let Ye=Se.getBoundFramebuffer(Z.READ_FRAMEBUFFER);Se.bindFramebuffer(Z.READ_FRAMEBUFFER,De);try{let nt=I.textures[we],yt=nt.format,Ve=nt.type;I.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+we);let ht=T0(nt);if(ht.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=I.width-j&&se>=0&&se<=I.height-Q&&Z.readPixels(K,se,j,Q,re.convert(yt),re.convert(Ve),be)}finally{Se.bindFramebuffer(Z.READ_FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(I,K,se,j,Q,be,Fe,we=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Ke.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Fe!==void 0&&(De=De[Fe]),Array.isArray(De)&&(De=De[0]),De)if(K>=0&&K<=I.width-j&&se>=0&&se<=I.height-Q){let Ye=Se.getBoundFramebuffer(Z.READ_FRAMEBUFFER);Se.bindFramebuffer(Z.READ_FRAMEBUFFER,De);let nt=I.textures[we],yt=nt.format,Ve=nt.type;I.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+we);let ht=T0(nt);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Zt),Z.bufferData(Z.PIXEL_PACK_BUFFER,be.byteLength,Z.STREAM_READ),Z.readPixels(K,se,j,Q,re.convert(yt),re.convert(Ve),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Se.bindFramebuffer(Z.READ_FRAMEBUFFER,Ye);let kt=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await zx(Z,kt,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Zt),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,be),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(Zt),Z.deleteSync(kt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,K=null,se=0){let j=Math.pow(2,-se),Q=Math.floor(I.image.width*j),be=Math.floor(I.image.height*j),Fe=K!==null?K.x:0,we=K!==null?K.y:0;H.setTexture2D(I,0),Se.activeTexture(Z.TEXTURE0),Z.copyTexSubImage2D(Z.TEXTURE_2D,se,0,0,Fe,we,Q,be),Se.unbindTexture()},this.copyTextureToTexture=function(I,K,se=null,j=null,Q=0,be=0){let Fe,we,De,Ye,nt,yt,Ve,ht,Zt,kt=I.isCompressedTexture?I.mipmaps[be]:I.image;if(se!==null)Fe=se.max.x-se.min.x,we=se.max.y-se.min.y,De=se.isBox3?se.max.z-se.min.z:1,Ye=se.min.x,nt=se.min.y,yt=se.isBox3?se.min.z:0;else{let Et=Math.pow(2,-Q);Fe=Math.floor(I.width*Et),we=Math.floor(I.height*Et),I.isDataArrayTexture?De=kt.depth:I.isData3DTexture?De=Math.floor(kt.depth*Et):De=1,Ye=0,nt=0,yt=0}j!==null?(Ve=j.x,ht=j.y,Zt=j.z):(Ve=0,ht=0,Zt=0);let Bt=re.convert(K.format),An=re.convert(K.type),Be;K.isData3DTexture?(H.setTexture3D(K,0),Be=Z.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(H.setTexture2DArray(K,0),Be=Z.TEXTURE_2D_ARRAY):(H.setTexture2D(K,0),Be=Z.TEXTURE_2D),Se.activeTexture(Z.TEXTURE0),Se.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,K.flipY),Se.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),Se.pixelStorei(Z.UNPACK_ALIGNMENT,K.unpackAlignment);let Fn=Se.getParameter(Z.UNPACK_ROW_LENGTH),Rt=Se.getParameter(Z.UNPACK_IMAGE_HEIGHT),xr=Se.getParameter(Z.UNPACK_SKIP_PIXELS),Rn=Se.getParameter(Z.UNPACK_SKIP_ROWS),Eu=Se.getParameter(Z.UNPACK_SKIP_IMAGES);Se.pixelStorei(Z.UNPACK_ROW_LENGTH,kt.width),Se.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,kt.height),Se.pixelStorei(Z.UNPACK_SKIP_PIXELS,Ye),Se.pixelStorei(Z.UNPACK_SKIP_ROWS,nt),Se.pixelStorei(Z.UNPACK_SKIP_IMAGES,yt);let ks=I.isDataArrayTexture||I.isData3DTexture,_r=K.isDataArrayTexture||K.isData3DTexture;if(I.isDepthTexture){let Et=Ke.get(I),dn=Ke.get(K),wi=Ke.get(Et.__renderTarget),zt=Ke.get(dn.__renderTarget);Se.bindFramebuffer(Z.READ_FRAMEBUFFER,wi.__webglFramebuffer),Se.bindFramebuffer(Z.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let tn=0;tn<De;tn++)ks&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ke.get(I).__webglTexture,Q,yt+tn),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ke.get(K).__webglTexture,be,Zt+tn)),Z.blitFramebuffer(Ye,nt,Ye+Fe,nt+we,Ve,ht,Ve+Fe,ht+we,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Se.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Se.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(Q!==0||I.isRenderTargetTexture||Ke.has(I)){let Et=Ke.get(I),dn=Ke.get(K);Se.bindFramebuffer(Z.READ_FRAMEBUFFER,X),Se.bindFramebuffer(Z.DRAW_FRAMEBUFFER,$);for(let wi=0;wi<De;wi++)ks?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Et.__webglTexture,Q,yt+wi):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Et.__webglTexture,Q),_r?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,dn.__webglTexture,be,Zt+wi):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,dn.__webglTexture,be),Q!==0?Z.blitFramebuffer(Ye,nt,Ye+Fe,nt+we,Ve,ht,Ve+Fe,ht+we,Z.COLOR_BUFFER_BIT,Z.NEAREST):_r?Z.copyTexSubImage3D(Be,be,Ve,ht,Zt+wi,Ye,nt,Fe,we):Z.copyTexSubImage2D(Be,be,Ve,ht,Ye,nt,Fe,we);Se.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Se.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else _r?I.isDataTexture||I.isData3DTexture?Z.texSubImage3D(Be,be,Ve,ht,Zt,Fe,we,De,Bt,An,kt.data):K.isCompressedArrayTexture?Z.compressedTexSubImage3D(Be,be,Ve,ht,Zt,kt.width,kt.height,De,Bt,kt.data):Z.texSubImage3D(Be,be,Ve,ht,Zt,Fe,we,De,Bt,An,kt):I.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,be,Ve,ht,Fe,we,Bt,An,kt.data):I.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,be,Ve,ht,kt.width,kt.height,Bt,kt.data):Z.texSubImage2D(Z.TEXTURE_2D,be,Ve,ht,Fe,we,Bt,An,kt);Se.pixelStorei(Z.UNPACK_ROW_LENGTH,Fn),Se.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Rt),Se.pixelStorei(Z.UNPACK_SKIP_PIXELS,xr),Se.pixelStorei(Z.UNPACK_SKIP_ROWS,Rn),Se.pixelStorei(Z.UNPACK_SKIP_IMAGES,Eu),be===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&Z.generateMipmap(Be),Se.unbindTexture()},this.initRenderTarget=function(I){Ke.get(I).__webglFramebuffer===void 0&&H.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?H.setTextureCube(I,0):I.isData3DTexture?H.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?H.setTexture2DArray(I,0):H.setTexture2D(I,0),Se.unbindTexture()},this.resetState=function(){te=0,J=0,le=null,Se.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};function rs(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new et;l.morphTargetsRelative=a;let c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0,m=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[f].length!==s[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f]),m++}if(m!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let m=s[d].index;for(let f=0;f<m.count;++f)u.push(m.getX(f)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=P_(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let m=[];for(let _=0;_<o[h].length;++_)m.push(o[h][_][d]);let f=P_(m);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(f)}}}return l}function P_(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?on:h.gpuType;if(i===-1&&(i=u),i!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new ot(o,t,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,m=h.count;d<m;d++)for(let f=0;f<t;f++){let _=h.getComponent(d,f);a.setComponent(d+u,f,_)}}else o.set(h.array,l);l+=h.count*t}return i!==void 0&&(a.gpuType=i),a}var _E=new Float64Array(1),dT=new Int32Array(_E.buffer);var U=(s,e,t)=>new N(s,e,t),sf=7,Ge=()=>(sf=sf*16807%2147483647,sf/2147483647),cu=s=>{sf=s},It=(s,e,t)=>s+(e-s)*t,po=(s,e,t)=>Math.min(t,Math.max(e,s));function mo(s,e){if(e<=s[0][0])return s[0][1];for(let t=1;t<s.length;t++)if(e<=s[t][0]){let[n,i]=s[t-1],[r,o]=s[t];return i+(o-i)*(e-n)/(r-n)}return s[s.length-1][1]}function Mn(s,e){let t=document.createElement("canvas");t.width=t.height=s,e(t.getContext("2d"),s);let n=new Gr(t);return n.wrapS=n.wrapT=Kn,n.anisotropy=8,n.colorSpace=nn,n}function Ps(s,e,t,n,i=1.6){for(let r=0;r<t;r++){let o=Ge()<.5?0:255;s.fillStyle=`rgba(${o},${o},${o},${Ge()*n})`;let a=Ge()*i+.4;s.fillRect(Ge()*e,Ge()*e,a,a)}}function fo(s,e,t,n,i,r,o){for(let a=0;a<t;a++){let l=Ge()*e,c=Ge()*e,h=It(i,r,Ge()),u=n[Math.floor(Ge()*n.length)];for(let d of[-e,0,e])for(let m of[-e,0,e]){if(l+d+h<0||l+d-h>e||c+m+h<0||c+m-h>e)continue;let f=s.createRadialGradient(l+d,c+m,0,l+d,c+m,h);f.addColorStop(0,`rgba(${u},${o})`),f.addColorStop(1,`rgba(${u},0)`),s.fillStyle=f,s.fillRect(l+d-h,c+m-h,2*h,2*h)}}}var hi=(s,e,t)=>{s.fillStyle=t,s.fillRect(0,0,e,e)},ki={concrete:Mn(512,(s,e)=>{hi(s,e,"#c3c2bb"),fo(s,e,70,["150,148,140","225,224,216"],30,110,.22),Ps(s,e,5e3,.1),s.strokeStyle="rgba(70,70,66,.20)";for(let t=0;t<=2;t++)s.beginPath(),s.moveTo(0,t*e/2),s.lineTo(e,t*e/2),s.stroke()}),plaster:Mn(256,(s,e)=>{hi(s,e,"#f1efe7"),fo(s,e,24,["222,218,205","255,255,250"],20,80,.25),Ps(s,e,1600,.05)}),asphalt:Mn(512,(s,e)=>{hi(s,e,"#55585a"),fo(s,e,40,["64,66,68","108,110,110"],30,120,.25),Ps(s,e,16e3,.2,1.8)}),grass:Mn(512,(s,e)=>{hi(s,e,"#6f8b45"),fo(s,e,120,["88,116,50","132,150,80","150,146,92","70,98,44"],14,70,.35);for(let t=0;t<9e3;t++){s.strokeStyle=`rgba(${60+Ge()*90},${90+Ge()*80},${30+Ge()*40},.35)`;let n=Ge()*e,i=Ge()*e;s.beginPath(),s.moveTo(n,i),s.lineTo(n+Ge()*4-2,i-Ge()*6),s.stroke()}}),earth:Mn(512,(s,e)=>{hi(s,e,"#b3a489"),fo(s,e,90,["150,132,104","198,184,156","134,140,96"],20,90,.28),Ps(s,e,8e3,.14,2.2)}),soil:Mn(512,(s,e)=>{hi(s,e,"#8d6f4f"),fo(s,e,90,["112,84,58","160,130,96"],16,80,.35),Ps(s,e,7e3,.2,3)}),brick:Mn(512,(s,e)=>{hi(s,e,"#cfc6b6");let t=e/16,n=e/4;for(let i=0;i<16;i++)for(let r=-1;r<5;r++){let o=Ge()*34;s.fillStyle=`rgb(${158+o},${80+o*.7},${56+o*.6})`,s.fillRect(r*n+i%2*n/2+2,i*t+2,n-4,t-4)}Ps(s,e,3e3,.14)}),stone:Mn(512,(s,e)=>{hi(s,e,"#8b8a82");let t=8,n=e/t;for(let i=0;i<t;i++)for(let r=0;r<t;r++){let o=95+Ge()*70;s.fillStyle=`rgb(${o},${o},${o*.95})`,s.beginPath();let a=7,l=[];for(let c=0;c<a;c++){let h=c/a*6.283,u=n*(.4+Ge()*.14);l.push([i*n+n/2+Math.cos(h)*u,r*n+n/2+Math.sin(h)*u])}s.moveTo(...l[0]),l.slice(1).forEach(c=>s.lineTo(...c)),s.closePath(),s.fill(),s.strokeStyle="rgba(40,40,36,.5)",s.lineWidth=2,s.stroke()}Ps(s,e,5e3,.18)}),andesit:Mn(512,(s,e)=>{hi(s,e,"#4d5154");let t=e/12;for(let n=0;n<12;n++){let i=-Ge()*60;for(;i<e;){let r=50+Ge()*110,o=62+Ge()*46;s.fillStyle=`rgb(${o},${o+3},${o+5})`,s.fillRect(i+1.5,n*t+1.5,r-3,t-3),i+=r}}Ps(s,e,8e3,.2)}),roof:Mn(256,(s,e)=>{hi(s,e,"#a5553a");for(let t=0;t<8;t++){for(let n=0;n<10;n++){let i=Ge()*36-14;s.fillStyle=`rgb(${168+i},${88+i},${60+i})`,s.fillRect(n*e/10+1,t*e/8,e/10-2,e/8-2)}s.fillStyle="rgba(40,15,8,.45)",s.fillRect(0,(t+1)*e/8-4,e,4)}}),seng:Mn(256,(s,e)=>{for(let t=0;t<16;t++){let n=s.createLinearGradient(t*e/16,0,(t+1)*e/16,0);n.addColorStop(0,"#8e979b"),n.addColorStop(.5,"#c9d0d2"),n.addColorStop(1,"#8e979b"),s.fillStyle=n,s.fillRect(t*e/16,0,e/16+1,e)}fo(s,e,14,["150,130,112"],20,60,.1)}),tile:Mn(256,(s,e)=>{hi(s,e,"#d9d4c8"),Ps(s,e,2500,.08),s.strokeStyle="#9d978a",s.lineWidth=4,s.strokeRect(0,0,e,e)}),clad:Mn(256,(s,e)=>{for(let t=0;t<8;t++){let n=s.createLinearGradient(t*e/8,0,(t+1)*e/8,0);n.addColorStop(0,"#3f4a4b"),n.addColorStop(.12,"#8c989a"),n.addColorStop(.85,"#a7b2b3"),n.addColorStop(1,"#3f4a4b"),s.fillStyle=n,s.fillRect(t*e/8,0,e/8+1,e)}}),hatch:Mn(128,(s,e)=>{hi(s,e,"#ffffff"),s.strokeStyle="rgba(0,0,0,.45)",s.lineWidth=4;for(let t=-e;t<2*e;t+=e/4)s.beginPath(),s.moveTo(t,e),s.lineTo(t+e,0),s.stroke()}),hazard:Mn(128,(s,e)=>{hi(s,e,"#f3b71b"),s.fillStyle="#20221f";for(let t=-e;t<2*e;t+=e/2)s.beginPath(),s.moveTo(t,e),s.lineTo(t+e/4,e),s.lineTo(t+e/4+e,0),s.lineTo(t+e,0),s.fill()})};ki.mesh=Mn(128,(s,e)=>{s.clearRect(0,0,e,e),s.strokeStyle="#5f6b6d",s.lineWidth=9;for(let t of[-e,0,e])s.beginPath(),s.moveTo(t,0),s.lineTo(t+e,e),s.moveTo(t+e,0),s.lineTo(t,e),s.stroke()});ki.chev=Mn(128,(s,e)=>{s.clearRect(0,0,e,e),s.strokeStyle="#ffffff",s.lineWidth=13,s.lineCap="round",s.lineJoin="round",s.beginPath(),s.moveTo(e*.24,e*.62),s.lineTo(e*.5,e*.34),s.lineTo(e*.76,e*.62),s.stroke()});ki.ripple=(()=>{let e=new Float32Array(65536),t=[];for(let a=0;a<26;a++)t.push([Math.round(Ge()*14-7),Math.round(Ge()*14-7),Ge()*6.28,1/(1+a*.12)]);for(let a=0;a<256;a++)for(let l=0;l<256;l++){let c=0;for(let h of t)c+=Math.sin((h[0]*l+h[1]*a)/256*6.283+h[2])*h[3];e[a*256+l]=c}let n=document.createElement("canvas");n.width=n.height=256;let i=n.getContext("2d"),r=i.createImageData(256,256);for(let a=0;a<256;a++)for(let l=0;l<256;l++){let c=e[a*256+(l+1)%256]-e[a*256+(l+256-1)%256],h=e[(a+1)%256*256+l]-e[(a+256-1)%256*256+l],u=Math.hypot(c,h,2.4),d=(a*256+l)*4;r.data[d]=128-c/u*127,r.data[d+1]=128-h/u*127,r.data[d+2]=128+2.4/u*127,r.data[d+3]=255}i.putImageData(r,0,0);let o=new Gr(n);return o.wrapS=o.wrapT=Kn,o})();var Ba={concrete:["#cfcdc4",.92,0,"concrete",2.4],concreteNew:["#d9dcd6",.88,0,"concrete",2.4],plaster:["#eeebe0",.9,0,"plaster",2],asphalt:["#c4c5c6",.95,0,"asphalt",5],asphaltTol:["#a9abae",.95,0,"asphalt",6],grass:["#b9c79a",1,0,"grass",7],earth:["#c4bda4",1,0,"earth",9],soil:["#ffffff",1,0,"soil",2.2],sand:["#d9c48f",1,0,"soil",1.2],brick:["#ffffff",.9,0,"brick",1],stone:["#ffffff",.95,0,"stone",2],andesit:["#ffffff",.8,0,"andesit",1.2],roof:["#d8c8c0",.85,0,"roof",2],seng:["#ffffff",.6,.35,"seng",1.6],tile:["#d9cfbd",.5,0,"tile",.3],clad:["#ffffff",.5,.2,"clad",.8],hazard:["#ffffff",.6,0,"hazard",.6],steel:["#5b6a70",.42,.75],steelDark:["#2e3638",.5,.6],galv:["#aab4b6",.38,.8],gantry:["#e0a21c",.45,.35],pumpBlue:["#1f5f9e",.35,.35],pumpGrey:["#6d7a80",.4,.6],valve:["#1d4f8f",.38,.3],wheel:["#c2352b",.45,.2],pipe:["#2f7a53",.4,.25],hdpe:["#20262a",.5,.05],panel:["#b9c3c4",.45,.25],door:["#3b5f56",.5,.2],white:["#f6f6f2",.7,0],black:["#1b1d1e",.6,0],mark:["#f4f4ee",.8,0],yellow:["#efb928",.6,.05],rail:["#dfe4e3",.35,.55],leaf:["#4c7a38",.95,0],leaf2:["#6b9a45",.95,0],trunk:["#6e5640",1,0],rebar:["#b4532a",.55,.55],rebar2:["#d98a3d",.55,.5],glass:["#26363c",.15,.4],plafond:["#fbfaf5",.95,0],green:["#0c6b3c",.5,.1],skin:["#a87450",.8,0],orange:["#e8661b",.7,0],cloth:["#2f4a68",.9,0]},vt={};for(let s in Ba){let[e,t,n,i]=Ba[s];vt[s]=new ws({color:e,roughness:t,metalness:n,map:i?ki[i]:null,side:an}),vt[s].name=s}var yE=s=>Ba[s]?.[4]||1;vt.mesh=new ws({map:ki.mesh,alphaTest:.35,side:an,roughness:.5,metalness:.5,name:"mesh"});Ba.mesh=[0,0,0,0,.09];var vE=ki.ripple,rf=(s,e,t=.5)=>new $r({color:s,roughness:.16,metalness:0,transparent:!0,opacity:e,normalMap:vE,normalScale:new ae(t,t),side:an,envMapIntensity:.7,depthWrite:!1});vt.water=rf("#0f77a6",.9,.4);vt.water.name="water";Ba.water=[0,0,0,0,2.4];vt.river=rf("#2f6a66",.93,.45);vt.river.name="river";Ba.river=[0,0,0,0,5];vt.chev=new ai({map:ki.chev,transparent:!0,opacity:.92,depthWrite:!1,side:an,name:"chev"});vt.flow=new ai({map:ki.chev,color:"#7fe3ff",transparent:!0,depthTest:!1,depthWrite:!1,side:an});function SE(s,e){s=s.index?s.toNonIndexed():s,s.attributes.normal||s.computeVertexNormals();let t=s.attributes.position,n=s.attributes.normal,i=new Float32Array(t.count*2);for(let r=0;r<t.count;r+=3){let o=Math.abs(n.getX(r)+n.getX(r+1)+n.getX(r+2)),a=Math.abs(n.getY(r)+n.getY(r+1)+n.getY(r+2)),l=Math.abs(n.getZ(r)+n.getZ(r+1)+n.getZ(r+2)),c=n.getX(r),h=n.getZ(r);for(let u=r;u<r+3;u++){let d,m;if(a>=o&&a>=l)d=t.getX(u),m=t.getZ(u);else{let f=Math.hypot(c,h)||1;d=(t.getX(u)*-h+t.getZ(u)*c)/f,m=t.getY(u)}i[u*2]=d/e,i[u*2+1]=m/e}}return s.setAttribute("uv",new ot(i,2)),s}var me=(s,e,t,n,i,r)=>{let o=new ci(Math.abs(e-s),Math.abs(n-t),Math.abs(r-i));return o.translate((s+e)/2,(t+n)/2,(i+r)/2),o},Wt=(s,e,t,n,i,r,o=0)=>{let a=new ci(n,i,r);return o&&a.rotateY(o),a.translate(s,e,t),a};function L_(s,e=[]){let t=new ji(s.map(n=>new ae(n[0],-n[1])));return e.forEach(n=>t.holes.push(new Ji(n.map(i=>new ae(i[0],-i[1]))))),t}function bn(s,e,t,n=[]){let i=new Xr(L_(s,n),{depth:t-e,bevelEnabled:!1});return i.rotateX(-Math.PI/2),i.translate(0,e,0),i}function ka(s,e,t=[]){let n=new Yr(L_(s,t));return n.rotateX(-Math.PI/2),n.translate(0,e,0),n}var Ls=(s,e,t,n)=>[[s,t],[e,t],[e,n],[s,n]];function mt(s,e,t,n=t,i=20){let r=e.clone().sub(s),o=r.length(),a=new tr(n,t,o,i);return a.translate(0,o/2,0),a.applyQuaternion(new Gt().setFromUnitVectors(U(0,1,0),r.normalize())),a.translate(s.x,s.y,s.z),a}function os(s,e,t=e*1.6,n=18){let i=new Hr,r=s[0].clone();for(let a=1;a<s.length-1;a++){let l=s[a],c=s[a-1].clone().sub(l),h=s[a+1].clone().sub(l),u=Math.min(t,c.length()*.48,h.length()*.48),d=l.clone().add(c.normalize().multiplyScalar(u)),m=l.clone().add(h.normalize().multiplyScalar(u));r.distanceTo(d)>.001&&i.add(new nr(r,d)),i.add(new ir(d,l.clone(),m)),r=m}i.add(new nr(r,s[s.length-1].clone()));let o=[];return i.curves.forEach(a=>{o.push(new Zr(a,a.isLineCurve3?1:8,e,n,!1).toNonIndexed())}),rs(o)}var di=(s,e,t,n=.03)=>{let i=e.clone().normalize();return mt(s.clone().addScaledVector(i,-n/2),s.clone().addScaledVector(i,n/2),t,t,24)};function go(s,e,t,n=8,i=.014){let r=e.clone().normalize(),o=Math.abs(r.y)<.9?U(0,1,0):U(1,0,0),a=o.clone().cross(r).normalize(),l=r.clone().cross(a),c=[];for(let h=0;h<n;h++){let u=h/n*6.283,d=s.clone().addScaledVector(a,Math.cos(u)*t).addScaledVector(l,Math.sin(u)*t);c.push(mt(d.clone().addScaledVector(r,-.045),d.clone().addScaledVector(r,.045),i,i,6))}return rs(c.map(h=>h.toNonIndexed()))}function ft(s,e=!1,t=!1){let n=[],i=(o,a,l)=>n.push(o.x,o.y,o.z,a.x,a.y,a.z,l.x,l.y,l.z);for(let o=0;o<s.length-1;o++){let a=s[o],l=s[o+1],c=a.length;for(let h=0;h<(e?c:c-1);h++){let u=(h+1)%c;i(a[h],l[h],a[u]),i(a[u],l[h],l[u])}}if(t)for(let[o,a]of[[s[0],1],[s[s.length-1],-1]]){let l=[],c=o[0],h=o.reduce((d,m)=>{let f=m.clone().sub(c);return f.y=0,f.length()>d.length()?f:d},U()).normalize(),u=o.map(d=>new ae(d.clone().sub(c).dot(h),d.y));Zn.triangulateShape(u,[]).forEach(d=>a>0?i(o[d[0]],o[d[1]],o[d[2]]):i(o[d[0]],o[d[2]],o[d[1]]))}let r=new et;return r.setAttribute("position",new Ae(n,3)),r.computeVertexNormals(),r}function Mi(s,e){return s.map((t,n)=>{let i=s[Math.max(0,n-1)],r=s[Math.min(s.length-1,n+1)],o=n?nf(s[n-1],t):nf(t,r),a=n<s.length-1?nf(t,r):nf(i,t),l=o[0]+a[0],c=o[1]+a[1],h=Math.hypot(l,c);l/=h,c/=h;let u=1/Math.max(.45,l*o[0]+c*o[1]),d=typeof e=="function"?e(n):e;return[t[0]+l*d*u,t[1]+c*d*u]})}var nf=(s,e)=>{let t=e[0]-s[0],n=e[1]-s[1],i=Math.hypot(t,n)||1;return[-n/i,t/i]};function Vn(s,e){let t=[];for(let n=0;n<s.length-1;n++){let i=Math.max(1,Math.ceil(Math.hypot(s[n+1][0]-s[n][0],s[n+1][1]-s[n][1])/e));for(let r=0;r<i;r++)t.push(s[n].map((o,a)=>It(o,s[n+1][a],r/i)))}return t.push(s[s.length-1]),t}function Rm(s,e,t,n){let i=Mi(s,u=>-e(u)/2),r=Mi(s,u=>e(u)/2),o=[],a=[],l=[],c=0;s.forEach((u,d)=>{if(d&&(c+=Math.hypot(u[0]-s[d-1][0],u[1]-s[d-1][1])),o.push(i[d][0],t(d),i[d][1],r[d][0],t(d),r[d][1]),a.push(0,c/n,1,c/n),d){let m=d*2;l.push(m-2,m-1,m,m,m-1,m+1)}});let h=new et;if(h.setAttribute("position",new Ae(o,3)),h.setAttribute("uv",new Ae(a,2)),h.setIndex(l),h.computeVertexNormals(),h.attributes.normal.getY(0)<0)for(let u=0;u<h.attributes.normal.count;u++)h.attributes.normal.setXYZ(u,0,1,0);return h}var ei={};function as(s,e,t={}){let n=new Ii;return n.name=s,n.userData={id:s,...t,geo:{}},e.add(n),ei[s]=n,n}function O(s,e,t,n=!0){e=e.index?e.toNonIndexed():e,n&&(e=SE(e,yE(t)));for(let i of Object.keys(e.attributes))["position","normal","uv"].includes(i)||e.deleteAttribute(i);(s.userData.geo[t]??=[]).push(e)}function za(s,e=!0){for(let t in s.userData.geo){let n=rs(s.userData.geo[t]),i=new Ft(n,vt[t]),r=["water","river","chev","flow"].includes(t);i.castShadow=e&&!r,i.receiveShadow=!r,r&&(i.renderOrder=t==="chev"?6:5),i.userData.comp=s.userData.id,i.userData.mk=t,s.add(i)}return s.userData.geo={},s}var D_={type:"change"},Im={type:"start"},U_={type:"end"},of=new Di,N_=new qn,ME=Math.cos(70*Bi.DEG2RAD),un=new N,ti=2*Math.PI,Pt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Cm=1e-6,af=class extends ba{constructor(e,t=null){super(e,t),this.state=Pt.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:As.ROTATE,MIDDLE:As.DOLLY,RIGHT:As.PAN},this.touches={ONE:Rs.ROTATE,TWO:Rs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new Gt,this._lastTargetPosition=new N,this._quat=new Gt().setFromUnitVectors(e.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new io,this._sphericalDelta=new io,this._scale=1,this._panOffset=new N,this._rotateStart=new ae,this._rotateEnd=new ae,this._rotateDelta=new ae,this._panStart=new ae,this._panEnd=new ae,this._panDelta=new ae,this._dollyStart=new ae,this._dollyEnd=new ae,this._dollyDelta=new ae,this._dollyDirection=new N,this._mouse=new ae,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=wE.bind(this),this._onPointerDown=bE.bind(this),this._onPointerUp=EE.bind(this),this._onContextMenu=LE.bind(this),this._onMouseWheel=RE.bind(this),this._onKeyDown=CE.bind(this),this._onTouchStart=IE.bind(this),this._onTouchMove=PE.bind(this),this._onMouseDown=TE.bind(this),this._onMouseMove=AE.bind(this),this._interceptControlDown=DE.bind(this),this._interceptControlUp=NE.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Pt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(D_),this.update(),this.state=Pt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;un.copy(t).sub(this.target),un.applyQuaternion(this._quat),this._spherical.setFromVector3(un),this.autoRotate&&this.state===Pt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=ti:n>Math.PI&&(n-=ti),i<-Math.PI?i+=ti:i>Math.PI&&(i-=ti),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(un.setFromSpherical(this._spherical),un.applyQuaternion(this._quatInverse),t.copy(this.target).add(un),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=un.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new N(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=un.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(of.origin.copy(this.object.position),of.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(of.direction))<ME?this.object.lookAt(this.target):(N_.setFromNormalAndCoplanarPoint(this.object.up,this.target),of.intersectPlane(N_,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Cm||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Cm||this._lastTargetPosition.distanceToSquared(this.target)>Cm?(this.dispatchEvent(D_),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ti/60*this.autoRotateSpeed*e:ti/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){un.setFromMatrixColumn(t,0),un.multiplyScalar(-e),this._panOffset.add(un)}_panUp(e,t){this.screenSpacePanning===!0?un.setFromMatrixColumn(t,1):(un.setFromMatrixColumn(t,0),un.crossVectors(this.object.up,un)),un.multiplyScalar(e),this._panOffset.add(un)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;un.copy(i).sub(this.target);let r=un.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(ti*this._rotateDelta.x/t.clientHeight),this._rotateUp(ti*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(ti*this._rotateDelta.x/t.clientHeight),this._rotateUp(ti*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ae,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function bE(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function wE(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function EE(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(U_),this.state=Pt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function TE(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case As.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Pt.DOLLY;break;case As.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Pt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Pt.ROTATE}break;case As.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Pt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Pt.PAN}break;default:this.state=Pt.NONE}this.state!==Pt.NONE&&this.dispatchEvent(Im)}function AE(s){switch(this.state){case Pt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Pt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Pt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function RE(s){this.enabled===!1||this.enableZoom===!1||this.state!==Pt.NONE||(s.preventDefault(),this.dispatchEvent(Im),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(U_))}function CE(s){this.enabled!==!1&&this._handleKeyDown(s)}function IE(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Rs.ROTATE:if(this.enableRotate===!1){this.state=Pt.NONE;break}this._handleTouchStartRotate(s),this.state=Pt.TOUCH_ROTATE;break;case Rs.PAN:if(this.enablePan===!1){this.state=Pt.NONE;break}this._handleTouchStartPan(s),this.state=Pt.TOUCH_PAN;break;default:this.state=Pt.NONE}break;case 2:switch(this.touches.TWO){case Rs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Pt.TOUCH_DOLLY_PAN;break;case Rs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Pt.TOUCH_DOLLY_ROTATE;break;default:this.state=Pt.NONE}break;default:this.state=Pt.NONE}this.state!==Pt.NONE&&this.dispatchEvent(Im)}function PE(s){switch(this._trackPointer(s),this.state){case Pt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Pt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Pt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Pt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Pt.NONE}}function LE(s){this.enabled!==!1&&s.preventDefault()}function DE(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function NE(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var uu=class extends At{constructor(e=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=e,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new ae(.5,.5),this.rotation2D=0,this.addEventListener("removed",function(){this.traverse(function(t){t.element&&t.element instanceof t.element.ownerDocument.defaultView.Element&&t.element.parentNode!==null&&t.element.remove()})})}copy(e,t){return super.copy(e,t),this.element=e.element.cloneNode(!0),this.center=e.center,this.rotation2D=e.rotation2D,this}},Ga=new N,O_=new qe,F_=new qe,B_=new N,k_=new N,lf=class{constructor(e={}){let t=this,n,i,r,o,a={objects:new WeakMap},l=e.element!==void 0?e.element:document.createElement("div");l.style.overflow="hidden",this.domElement=l,this.sortObjects=!0,this.getSize=function(){return{width:n,height:i}},this.render=function(f,_){f.matrixWorldAutoUpdate===!0&&f.updateMatrixWorld(),_.parent===null&&_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),O_.copy(_.matrixWorldInverse),F_.multiplyMatrices(_.projectionMatrix,O_),h(f,f,_),this.sortObjects&&m(f)},this.setSize=function(f,_){n=f,i=_,r=n/2,o=i/2,l.style.width=f+"px",l.style.height=_+"px"};function c(f){f.isCSS2DObject&&(f.element.style.display="none");for(let _=0,p=f.children.length;_<p;_++)c(f.children[_])}function h(f,_,p){if(f.visible===!1){c(f);return}if(f.isCSS2DObject){Ga.setFromMatrixPosition(f.matrixWorld),Ga.applyMatrix4(F_);let g=Ga.z>=-1&&Ga.z<=1&&f.layers.test(p.layers)===!0,v=f.element;if(v.style.display=g===!0?"":"none",g===!0){f.onBeforeRender(t,_,p);let S=100*f.center.x,A=100*f.center.y;v.style.transformOrigin=`${S}% ${A}%`;let T=-f.rotation2D,M=Ga.x*r+r,w=-Ga.y*o+o;v.style.transform=`translate(${-S}%, ${-A}%) translate(${M}px, ${w}px) rotate(${T}rad)`,v.parentNode!==l&&l.appendChild(v),f.onAfterRender(t,_,p)}let b={distanceToCameraSquared:u(p,f)};a.objects.set(f,b)}for(let g=0,v=f.children.length;g<v;g++)h(f.children[g],_,p)}function u(f,_){return B_.setFromMatrixPosition(f.matrixWorld),k_.setFromMatrixPosition(_.matrixWorld),B_.distanceToSquared(k_)}function d(f){let _=[];return f.traverseVisible(function(p){p.isCSS2DObject&&_.push(p)}),_}function m(f){let _=d(f).sort(function(g,v){if(g.renderOrder!==v.renderOrder)return v.renderOrder-g.renderOrder;let b=a.objects.get(g).distanceToCameraSquared,S=a.objects.get(v).distanceToCameraSquared;return b-S}),p=_.length;for(let g=0,v=_.length;g<v;g++)_[g].element.style.zIndex=p-g}}};var Lm=512,G_=32,z_=new rt;function UE(s,e){let t=s.value;Object.defineProperty(s,"value",{get:()=>t,set:n=>{rn(e),t=n}})}var hu=class s extends Ft{constructor(){let e=s.SkyShader,t=new vn({name:e.name,uniforms:ur.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:mn,depthWrite:!1});super(new ci(1,1,1),t),UE(t.uniforms.turbidity,'Sky: "turbidity" has been deprecated. Multiply "mieCoefficient" by turbidity / 2 instead.'),this.isSky=!0,this._noiseTarget=new fn(Lm,Lm,{type:Qn,format:uo,depthBuffer:!1,generateMipmaps:!0,minFilter:jn,magFilter:Ot,wrapS:Kn,wrapT:Kn});let n=new et;n.setAttribute("position",new Ae([-1,3,0,-1,-1,0,3,-1,0],3)),n.setAttribute("uv",new Ae([0,2,0,0,2,0],2)),this._noiseMesh=new Ft(n,new vn({name:Pm.name,vertexShader:Pm.vertexShader,fragmentShader:Pm.fragmentShader,depthTest:!1,depthWrite:!1})),this._noiseMesh.frustumCulled=!1;let i=new Ts(-1,1,1,-1,0,1),r=this._noiseTarget,o=this._noiseMesh,a=!0;t.uniforms.noiseMap.value=r.texture,t.onBeforeRender=function(c,h,u){a===!0&&(a=!1,l(c,u)),c.getCurrentViewport(z_),t.uniforms.pixelAngle.value=2/(u.projectionMatrix.elements[5]*z_.w),t.uniforms.cameraDirection.value.setFromMatrixColumn(u.matrixWorld,2).negate()};function l(c,h){let u=c.getRenderTarget(),d=c.getActiveCubeFace(),m=c.getActiveMipmapLevel(),f=c.xr.enabled,_=c.shadowMap.autoUpdate;c.xr.enabled=!1,c.shadowMap.autoUpdate=!1,c.setRenderTarget(r),c.render(o,i),c.xr.enabled=f,c.shadowMap.autoUpdate=_,c.setRenderTarget(u,d,m);let p=h.viewport;p!==void 0&&c.state.viewport(p)}}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this._noiseTarget.dispose(),this._noiseMesh.geometry.dispose(),this._noiseMesh.material.dispose()}},Pm={name:"SkyNoiseShader",vertexShader:`
		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = vec4( position.xy, 0.0, 1.0 );

		}`,fragmentShader:`
		varying vec2 vUv;

		const float NOISE_CELLS = ${G_}.0;

		// gradient at a lattice corner, wrapped so the texture tiles; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( mod( i, NOISE_CELLS ).xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		void main() {

			gl_FragColor = vec4( noise( vUv * NOISE_CELLS ), 0.0, 0.0, 1.0 );

		}`};hu.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},mieDirectionalGSpread:{value:0},mieColor:{value:new Ie(.451084,.681483,1)},mieAlbedo:{value:new Ie(1,1,1)},absorptionScale:{value:1},absorptionColor:{value:new Ie(.3125,1,.04375)},sunPosition:{value:new N},sunSize:{value:1},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0},noiseMap:{value:null},pixelAngle:{value:.001},cameraDirection:{value:new N(0,0,-1)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 mieColor;
		uniform vec3 mieAlbedo;
		uniform float absorptionScale;
		uniform vec3 absorptionColor;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying vec3 vBetaMExt;
		varying vec3 vSunE;
		varying vec3 vSunFex;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const float MieConst = 4.0790479543861094E14;

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;
		const float ozoneExtinction = 0.016;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - exp( -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		float totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#ifdef USE_REVERSED_DEPTH_BUFFER

				gl_Position.z = 0.0; // set z to camera.far

			#else

				gl_Position.z = gl_Position.w; // set z to camera.far

			#endif

			vSunDirection = normalize( sunPosition );

			// stratospheric ozone (Chappuis band) absorption along incoming sun path
			float sunCos = max( 0.0, vSunDirection.y );
			float sunOzoneAirMass = 1.0 / sqrt( sunCos * sunCos + 0.004 );
			vSunE = sunIntensity( vSunDirection.y ) * exp( -( absorptionScale * ozoneExtinction ) * absorptionColor * sunOzoneAirMass );

			float sunfade = 1.0 - clamp( 1.0 - exp( vSunDirection.y ), 0.0, 1.0 );

			float rayleighCoefficient = max( 0.0, rayleigh - ( 1.0 - sunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients, the aerosols scatter mieAlbedo of the light they extinguish
			vBetaMExt = totalMie( turbidity ) * mieCoefficient * mieColor;
			vBetaM = vBetaMExt * mieAlbedo;

			// sun-path transmittance through lower troposphere to cloud altitude (~2km)
			float sunCloudCos = max( 0.0, vSunDirection.y + 0.03 );
			float sunCloudAirMass = 2.0 / ( sunCloudCos + sqrt( sunCloudCos * sunCloudCos + 0.012 ) );
			vSunFex = exp( -( ( vBetaR * 4600.0 + vBetaMExt * 190.0 ) * sunCloudAirMass ) );

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying vec3 vBetaMExt;
		varying vec3 vSunE;
		varying vec3 vSunFex;

		uniform float mieDirectionalG;
		uniform float mieDirectionalGSpread;
		uniform float sunSize;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;
		uniform sampler2D noiseMap;
		uniform float pixelAngle;
		uniform vec3 cameraDirection;

		const float NOISE_SIZE = ${Lm}.0;
		const float NOISE_CELLS = ${G_}.0;
		const float OCTAVE_LEVEL = 1.0566; // log2( 2.08 ), the mipmap step between noise octaves

		// gradient noise baked into a tiling texture; level picks the mipmap that fits the pixel footprint
		float noise( vec2 p, float level ) {
			return textureLod( noiseMap, p / NOISE_CELLS, level ).r;
		}

		// Fast scalar value noise for low-frequency macro weather modulation
		float hash( vec2 i ) {
			vec3 p = fract( vec3( i.xyx ) * 0.1031 );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.x + p.y ) * p.z );
		}

		float vnoise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * ( 3.0 - 2.0 * f );
			return mix(
				mix( hash( i ), hash( i + vec2( 1.0, 0.0 ) ), u.x ),
				mix( hash( i + vec2( 0.0, 1.0 ) ), hash( i + vec2( 1.0, 1.0 ) ), u.x ),
				u.y
			) * 2.0 - 1.0;
		}

		// Advance one rotated FBM octave (3-4-5 Pythagorean rotation avoids grid alignment)
		vec2 nextOctave( vec2 p, float drift ) {
			return vec2( p.x * 0.8 + p.y * 0.6, p.y * 0.8 - p.x * 0.6 ) * 2.08 + drift;
		}

		// 2-octave turret field for directional sun self-shadowing
		float cloudShadow( vec2 uv, float drift, float level ) {
			vec2 p = uv * 600.0;
			float base = 0.58 * noise( p, level );
			p = nextOctave( p, drift );
			base += 0.32 * noise( p, level + OCTAVE_LEVEL );
			return base * 0.72 + 0.5;
		}

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// angular radius of the sun disc in radians
		const float sunAngularRadius = 0.009308389071322325;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + cosTheta * cosTheta );
		}

		vec3 hgPhase( float cosTheta, vec3 g ) {
			vec3 g2 = g * g;
			vec3 invSqrt = inversesqrt( max( vec3( 1e-4 ), 1.0 - 2.0 * g * cosTheta + g2 ) );
			return ONE_OVER_FOURPI * ( 1.0 - g2 ) * ( invSqrt * invSqrt * invSqrt );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length (rational Kasten-Young air mass fit, <0.06% error on [0, 1])
			float cosZenith = max( 0.0, direction.y );
			float inverse = 1.0 / ( cosZenith + 0.02739 / ( 1.0 + cosZenith * ( 18.6 + 26.0 * cosZenith ) ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaMExt * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );
			float horizonMask = smoothstep( -0.15, 0.0, direction.y );

			float rPhase = rayleighPhase( ( cosTheta * horizonMask ) * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			// shorter wavelengths can scatter more strongly forward
			vec3 g = clamp( mieDirectionalG + mieDirectionalGSpread * vec3( -1.0, 0.0, 1.0 ), -0.99, 0.99 );
			vec3 mPhase = hgPhase( cosTheta, g ) * smoothstep( -0.06, 0.0, direction.y );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 betaScatOverExt = ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaMExt );
			vec3 LinBase = max( vec3( 0.0 ), vSunE * betaScatOverExt * ( 1.0 - Fex ) );
			vec3 Lin = LinBase * sqrt( LinBase );
			float sunHorizon = clamp( 1.0 - vSunDirection.y, 0.0, 1.0 );
			float sunHorizon2 = sunHorizon * sunHorizon;
			Lin *= mix( vec3( 1.0 ), sqrt( max( vec3( 0.0 ), vSunE * betaScatOverExt * Fex ) ), sunHorizon2 * sunHorizon2 * sunHorizon );

			// nightsky
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc with photospheric limb darkening: a linear law per channel
			// ( u ~ 0.54, 0.62, 0.73 ), normalized so the disc keeps its average color
			// small angles: 1 - cos( x ) = x * x / 2
			float sunRadius = sunAngularRadius * sunSize;
			float mu2 = clamp( 1.0 - 2.0 * ( 1.0 - cosTheta ) / ( sunRadius * sunRadius ), 0.0, 1.0 );
			float mu = sqrt( mu2 );
			vec3 sundisc = smoothstep( 0.0, 0.1, mu2 ) * ( vec3( 0.561, 0.479, 0.3568 ) + vec3( 0.6585, 0.7815, 0.9648 ) * mu ) * showSunDisc * smoothstep( -0.002, 0.002, direction.y );
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 skyInscatter = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );
			vec3 texColor = skyInscatter + L0 * 0.04 + sundiscColor;

			// Volumetric Cloud Slab
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Intersect view ray with base and top of a curved planetary cloud slab
				float elevation = mix( 1.0, 0.1, cloudElevation );
				float slabThickness = 0.26 * mix( 0.45, 1.0, smoothstep( 0.02, 0.20, direction.y ) );
				float shellBase = 2.0 / ( sqrt( direction.y * direction.y + 0.015 ) + direction.y );
				float shellTop = 2.0 * ( 1.0 + slabThickness ) / ( sqrt( direction.y * direction.y + 0.015 * ( 1.0 + slabThickness ) ) + direction.y );

				vec2 driftUV = vec2( time * cloudSpeed );
				vec2 uvBase = direction.xz * ( shellBase / elevation ) * cloudScale + driftUV;
				vec2 uvTop = direction.xz * ( shellTop / elevation ) * cloudScale + driftUV + vec2( 0.75, 0.3 ) * cloudScale;

				// mipmap level of the cloud noise, from the footprint of one pixel on the cloud layer:
				// the larger of the tangential and radial rates at which the shell coordinates change with view angle
				float shell = sqrt( direction.y * direction.y + 0.015 );
				float tangentialRate = 0.5 * shellBase;
				float radialRate = direction.y * tangentialRate + ( 1.0 - direction.y * direction.y ) * tangentialRate * tangentialRate * ( 1.0 + direction.y / shell );
				float footprint = pixelAngle * max( dot( direction, cameraDirection ), 0.05 ) * max( tangentialRate, radialRate );
				float noiseLevel = log2( footprint * cloudScale * ( 1200.0 * NOISE_SIZE / NOISE_CELLS ) / elevation + 1e-8 );

				float evolve = time * cloudSpeed * 200.0;
				float covEnv = cloudCoverage * ( 1.0 - cloudCoverage );
				float minThreshold = 1.0 - min( 1.0, cloudCoverage + covEnv * 0.75 );

				// Evaluate 2-octave macro field at slab base first to reject clear sky in 2 noise calls
				vec2 pBase = uvBase * 600.0;
				float macroBase = 0.55 * noise( pBase, noiseLevel );
				pBase = nextOctave( pBase, evolve );
				macroBase = ( macroBase + 0.275 * noise( pBase, noiseLevel + OCTAVE_LEVEL ) ) * 0.72 + 0.5;

				if ( macroBase + 0.34 > minThreshold ) {

					// Subtle large-scale weather modulation for natural cloud banks and storm breaks
					float weather = covEnv > 0.005 ? vnoise( ( uvBase + uvTop ) * 75.0 + vec2( 2.1, 1.3 ) ) : 0.0;
					float localCov = clamp( cloudCoverage + weather * covEnv * 0.65, 0.0, 1.0 );
					float threshold = 1.0 - localCov;

					if ( localCov > 0.005 && macroBase + 0.34 > threshold ) {

						vec2 pTop = uvTop * 600.0;
						float macroTop = 0.55 * noise( pTop, noiseLevel );
						pTop = nextOctave( pTop, evolve );
						macroTop = ( macroTop + 0.275 * noise( pTop, noiseLevel + OCTAVE_LEVEL ) ) * 0.72 + 0.5;

						if ( max( macroBase, macroTop ) + 0.24 > threshold ) {

							// Estimate smooth front-surface hit height to sample turret & billow detail once in 3D
							float baseHit = smoothstep( threshold - 0.12, threshold + 0.18, macroBase );
							float slopeDiff = macroTop - macroBase;
							float hPeak = clamp( 0.5 + 0.45 * slopeDiff / ( abs( slopeDiff ) + 0.12 ), 0.15, 0.82 );
							float hProbe = mix( hPeak, 0.18, baseHit * 0.80 );

							vec2 pHit = nextOctave( mix( pBase, pTop, hProbe ), evolve );
							float n3 = noise( pHit, noiseLevel + 2.0 * OCTAVE_LEVEL );
							pHit = nextOctave( pHit, evolve );
							float n4 = noise( pHit, noiseLevel + 3.0 * OCTAVE_LEVEL );

							// Feathery fractal wisps at fringes, transitioning to cauliflower billows on cumulus bodies
							float detailFade = smoothstep( 0.025, 0.24, direction.y );
							float micro = 0.0;
							float midMax = max( macroBase, macroTop ) + 0.12 * n3 + 0.06 * n4 * detailFade;

							if ( detailFade > 0.01 && midMax + 0.10 > threshold ) {

								pHit = nextOctave( pHit, evolve );
								float n5 = noise( pHit, noiseLevel + 4.0 * OCTAVE_LEVEL );
								vec2 ep = vec2( pHit.x * 0.8 + pHit.y * 0.6, pHit.y * 0.8 - pHit.x * 0.6 ) * 2.15 - evolve * 0.7;
								float n6 = noise( ep, noiseLevel + 4.0 * OCTAVE_LEVEL + 1.1043 ); // ep is scaled by 2.15, log2( 2.15 ) = 1.1043

								float wispy = 0.65 * n5 + 0.35 * n6;
								float billow = ( 0.66 * abs( n5 ) + 0.34 * abs( n6 ) - 0.46 ) * 1.45;
								float bodyMask = smoothstep( threshold - 0.01, threshold + 0.15, midMax );
								micro = mix( wispy * 0.09, billow * 0.16, bodyMask );

							}

							float sculpt = 0.12 * n3 + ( 0.06 * n4 + micro ) * detailFade;
							float fieldBase = clamp( macroBase + sculpt * mix( 0.90, 0.60, clamp( macroBase, 0.0, 1.0 ) ), 0.0, 1.0 );
							float fieldTop = clamp( macroTop + sculpt * mix( 1.20, 0.80, clamp( macroTop, 0.0, 1.0 ) ), 0.0, 1.0 );

							if ( max( fieldBase, fieldTop ) > threshold ) {

								float depthNorm = max( 0.18, 0.88 - threshold * 0.88 );
								float pathStretch = 1.0 / max( direction.y, 0.28 );
								float stepSigma = cloudDensity * ( 22.0 / 4.0 ) * mix( 1.0, pathStretch, 0.55 );

								float vis = 1.0;
								float densitySum = 0.0;
								float accumH = 0.0;
								float accumTower = 0.0;
								float accumField = 0.0;

								// Branchless 4-step slab integration (zero noise, sqrt, or exp inside loop)
								for ( int i = 0; i < 4; i ++ ) {

									float h = ( float( i ) + 0.5 ) * 0.25;
									float colNoise = mix( fieldBase, fieldTop, h );
									float colClamped = clamp( ( colNoise - threshold ) / depthNorm, 0.0, 1.0 );
									float towerHeight = ( 2.25 * colClamped ) / ( 1.0 + 1.25 * colClamped );

									float baseShape = smoothstep( 0.0, 0.13, h );
									float crownCap = smoothstep( 0.0, 0.32, towerHeight - h + 0.07 );
									float localDensity = colClamped * ( 0.45 + 0.75 * baseShape ) * crownCap;

									float x = localDensity * stepSigma;
									float stepTrans = 1.0 / ( 1.0 + x + 0.5 * x * x );
									float w = vis * ( 1.0 - stepTrans );
									accumH += w * h;
									accumTower += w * towerHeight;
									accumField += w * colNoise;
									vis *= stepTrans;
									densitySum += localDensity;

								}

								float horizonFade = smoothstep( 0.0, 0.015 + 0.03 * cloudElevation, direction.y );
								float alpha = ( 1.0 - exp( -densitySum * stepSigma ) ) * horizonFade;

								if ( alpha > 0.001 ) {

									float invW = 1.0 / max( 1.0 - vis, 1e-4 );
									float hEff = accumH * invW;
									float towerEff = accumTower * invW;
									float fieldEff = accumField * invW;

									// Project from 3D scattering point toward the sun for turret & belly self-shadowing
									vec2 uvHit = mix( uvBase, uvTop, hEff );
									float sunDist = mix( 0.95, 0.50, max( 0.0, vSunDirection.y ) ) * ( 1.15 - 0.50 * hEff );
									vec2 sunStep = vSunDirection.xz * ( ( sunDist / elevation ) * cloudScale );
									float sunRaw = cloudShadow( uvHit + sunStep, evolve, noiseLevel );
									float sunColDepth = clamp( ( sunRaw - threshold ) / depthNorm, 0.0, 1.0 );
									float sunTower = ( 2.25 * sunColDepth ) / ( 1.0 + 1.25 * sunColDepth );

									float sunRise = max( 0.0, vSunDirection.y ) * 0.26;
									float shadow3D = max( 0.0, sunTower - ( hEff + sunRise ) );
									float slopeShadow = max( 0.0, sunRaw - fieldEff );
									float overheadDepth = max( 0.0, towerEff - hEff );
									float densityExt = cloudDensity * ( 0.70 + 1.30 * cloudDensity );
									float tau = densityExt * ( shadow3D * 3.8 + slopeShadow * 6.0 + overheadDepth * mix( 0.8, 3.0, max( 0.0, vSunDirection.y ) ) + sunColDepth * 0.8 );

									// Dual-lobe Henyey-Greenstein phase + Beer-powder multiple scattering
									float fwdInv = inversesqrt( 1.5184 - 1.44 * cosTheta );
									float hgFwd = min( 0.4816 * fwdInv * fwdInv * fwdInv, 4.5 );
									float backInv = inversesqrt( 1.0625 + 0.5 * cosTheta );
									float hgBack = 0.9375 * backInv * backInv * backInv;
									float phase = mix( hgBack, hgFwd, 0.6 );

									float optDepth = densitySum * stepSigma;
									float powder = mix( 1.0 - 0.36 * exp( -optDepth * 1.3 ), 1.0, max( 0.0, cosTheta ) );
									// direct sunlight fades exponentially with depth; multiply scattered sunlight
									// fades with the slower two-stream law, which keeps thick clouds gray
									float scatter = exp( -tau ) * phase * powder
										+ 0.48 / ( 1.0 + 0.32 * tau ) * mix( 1.0, min( phase, 1.3 ), 0.28 );

									// Attenuate overhead sky ambient through column above hEff to shade flat cloud bases
									float dayFactor = max( smoothstep( -0.1, 0.02, vSunDirection.y ), 0.03 );
									vec3 sunColor = vSunE * vSunFex * mix( 0.011, 0.028, smoothstep( 0.0, 0.5, vSunDirection.y ) );
									vec3 ambientScat = ( vBetaR * ( THREE_OVER_SIXTEENPI * 1.5 ) + vBetaM * ONE_OVER_FOURPI ) / ( vBetaR + vBetaMExt );
									vec3 ambientBase = max( vec3( 0.0 ), vSunE * ambientScat * ( 1.0 - Fex ) );
									vec3 skyAmbientTop = ambientBase * sqrt( ambientBase ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

									float baseAlbedo = mix( 0.42, 0.20, cloudDensity );
									float skyAccess = exp( -overheadDepth * ( 0.65 + 1.65 * cloudDensity ) );
									float heightBounce = baseAlbedo + ( 1.08 - baseAlbedo ) * skyAccess * mix( 0.72, 1.0, hEff );
									vec3 cloudColor = ( skyAmbientTop * heightBounce + sunColor * scatter ) * dayFactor;

									// Composite through sub-cloud airlight while occluding solar disc and nightsky behind clouds
									float airFraction = mix( 0.35, 0.08, cloudElevation );
									float cloudOpticalDepth = dot( vBetaR * sR * airFraction + vBetaMExt * sM * min( 1.0, airFraction * 2.5 ), vec3( 0.2126, 0.7152, 0.0722 ) );
									float cloudTransmittance = exp( -cloudOpticalDepth );
									vec3 aerialCloud = mix( skyInscatter, cloudColor, cloudTransmittance );
									texColor = mix( texColor, aerialCloud, alpha );

								}

							}

						}

					}

				}

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var V_=new Vt,cf=new N,Va=class extends to{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new Ae(e,3)),this.setAttribute("uv",new Ae(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=this.attributes.instanceStart;if(n!==void 0&&n.count===t.length/6)n.data.array=t,n.data.needsUpdate=!0;else{let i=new ts(t,6,1);this.setAttribute("instanceStart",new yn(i,3,0)),this.setAttribute("instanceEnd",new yn(i,3,3))}return this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=this.attributes.instanceColorStart;if(n!==void 0&&n.count===t.length/6)n.data.array=t,n.data.needsUpdate=!0;else{let i=new ts(t,6,1);this.setAttribute("instanceColorStart",new yn(i,3,0)),this.setAttribute("instanceColorEnd",new yn(i,3,3))}return this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Kr(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vt);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),V_.setFromBufferAttribute(t),this.boundingBox.union(V_))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ht),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)cf.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(cf)),cf.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(cf));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};Ee.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ae},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Nn.line={uniforms:ur.merge([Ee.common,Ee.fog,Ee.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var hr=class extends vn{constructor(e){super({type:"LineMaterial",uniforms:ur.clone(Nn.line.uniforms),vertexShader:Nn.line.vertexShader,fragmentShader:Nn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var Dm=new rt,H_=new N,W_=new N,wn=new rt,En=new rt,ls=new rt,Nm=new N,Um=new qe,Tn=new Ma,X_=new N,uf=new Vt,hf=new Ht,cs=new rt,us,xo;function q_(s,e,t){return cs.set(0,0,-e,1).applyMatrix4(s.projectionMatrix),cs.multiplyScalar(1/cs.w),cs.x=xo/t.width,cs.y=xo/t.height,cs.applyMatrix4(s.projectionMatrixInverse),cs.multiplyScalar(1/cs.w),Math.abs(Math.max(cs.x,cs.y))}function OE(s,e){let t=s.matrixWorld,n=s.geometry,i=n.attributes.instanceStart,r=n.attributes.instanceEnd,o=Math.min(n.instanceCount,i.count);for(let a=0,l=o;a<l;a++){Tn.start.fromBufferAttribute(i,a),Tn.end.fromBufferAttribute(r,a),Tn.applyMatrix4(t);let c=new N,h=new N;us.distanceSqToSegment(Tn.start,Tn.end,h,c),h.distanceTo(c)<xo*.5&&e.push({point:h,pointOnLine:c,distance:us.origin.distanceTo(h),object:s,face:null,faceIndex:a,uv:null,uv1:null})}}function FE(s,e,t){let n=e.projectionMatrix,r=s.material.resolution,o=s.matrixWorld,a=s.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,h=Math.min(a.instanceCount,l.count),u=-e.near;us.at(1,ls),ls.w=1,ls.applyMatrix4(e.matrixWorldInverse),ls.applyMatrix4(n),ls.multiplyScalar(1/ls.w),ls.x*=r.x/2,ls.y*=r.y/2,ls.z=0,Nm.copy(ls),Um.multiplyMatrices(e.matrixWorldInverse,o);for(let d=0,m=h;d<m;d++){if(wn.fromBufferAttribute(l,d),En.fromBufferAttribute(c,d),wn.w=1,En.w=1,wn.applyMatrix4(Um),En.applyMatrix4(Um),wn.z>u&&En.z>u)continue;if(wn.z>u){let b=wn.z-En.z,S=(wn.z-u)/b;wn.lerp(En,S)}else if(En.z>u){let b=En.z-wn.z,S=(En.z-u)/b;En.lerp(wn,S)}wn.applyMatrix4(n),En.applyMatrix4(n),wn.multiplyScalar(1/wn.w),En.multiplyScalar(1/En.w),wn.x*=r.x/2,wn.y*=r.y/2,En.x*=r.x/2,En.y*=r.y/2,Tn.start.copy(wn),Tn.start.z=0,Tn.end.copy(En),Tn.end.z=0;let _=Tn.closestPointToPointParameter(Nm,!0);Tn.at(_,X_);let p=Bi.lerp(wn.z,En.z,_),g=p>=-1&&p<=1,v=Nm.distanceTo(X_)<xo*.5;if(g&&v){Tn.start.fromBufferAttribute(l,d),Tn.end.fromBufferAttribute(c,d),Tn.start.applyMatrix4(o),Tn.end.applyMatrix4(o);let b=new N,S=new N;us.distanceSqToSegment(Tn.start,Tn.end,S,b),t.push({point:S,pointOnLine:b,distance:us.origin.distanceTo(S),object:s,face:null,faceIndex:d,uv:null,uv1:null})}}}var df=class extends Ft{constructor(e=new Va,t=new hr({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,i=new Float32Array(2*t.count);for(let o=0,a=0,l=t.count;o<l;o++,a+=2)H_.fromBufferAttribute(t,o),W_.fromBufferAttribute(n,o),i[a]=a===0?0:i[a-1],i[a+1]=i[a]+H_.distanceTo(W_);let r=e.attributes.instanceDistanceStart;if(r!==void 0&&r.count===t.count)r.data.array=i,r.data.needsUpdate=!0;else{let o=new ts(i,2,1);e.setAttribute("instanceDistanceStart",new yn(o,1,0)),e.setAttribute("instanceDistanceEnd",new yn(o,1,1))}return this}raycast(e,t){let n=this.material.worldUnits,i=e.camera;if(i===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;us=e.ray;let o=this.matrixWorld,a=this.geometry,l=this.material;xo=l.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),hf.copy(a.boundingSphere).applyMatrix4(o);let c;if(n)c=xo*.5;else{let u=Math.max(i.near,hf.distanceToPoint(us.origin));c=q_(i,u,l.resolution)}if(hf.radius+=c,us.intersectsSphere(hf)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),uf.copy(a.boundingBox).applyMatrix4(o);let h;if(n)h=xo*.5;else{let u=Math.max(i.near,uf.distanceToPoint(us.origin));h=q_(i,u,l.resolution)}uf.expandByScalar(h),us.intersectsBox(uf)!==!1&&(n?OE(this,t):FE(this,i,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(Dm),this.material.uniforms.resolution.value.set(Dm.z,Dm.w))}};var Ha=class extends Va{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){let t=e.length-3,n=new Float32Array(2*t);for(let i=0;i<t;i+=3)n[2*i]=e[i],n[2*i+1]=e[i+1],n[2*i+2]=e[i+2],n[2*i+3]=e[i+3],n[2*i+4]=e[i+4],n[2*i+5]=e[i+5];return super.setPositions(n),this}setColors(e){let t=e.length-3,n=new Float32Array(2*t);for(let i=0;i<t;i+=3)n[2*i]=e[i],n[2*i+1]=e[i+1],n[2*i+2]=e[i+2],n[2*i+3]=e[i+3],n[2*i+4]=e[i+4],n[2*i+5]=e[i+5];return super.setColors(n),this}setFromPoints(e){let t=e.length-1,n=new Float32Array(6*t);for(let i=0;i<t;i++)n[6*i]=e[i].x,n[6*i+1]=e[i].y,n[6*i+2]=e[i].z||0,n[6*i+3]=e[i+1].x,n[6*i+4]=e[i+1].y,n[6*i+5]=e[i+1].z||0;return super.setPositions(n),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}};var ff=class extends df{constructor(e=new Ha,t=new hr({color:Math.random()*16777215})){super(e,t),this.isLine2=!0,this.type="Line2"}};var Y_={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]},dr=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new zm(e)}),this.register(function(e){return new Gm(e)}),this.register(function(e){return new Xm(e)}),this.register(function(e){return new qm(e)}),this.register(function(e){return new Ym(e)}),this.register(function(e){return new Zm(e)}),this.register(function(e){return new Vm(e)}),this.register(function(e){return new Hm(e)}),this.register(function(e){return new Wm(e)}),this.register(function(e){return new Km(e)}),this.register(function(e){return new $m(e)}),this.register(function(e){return new Jm(e)}),this.register(function(e){return new jm(e)}),this.register(function(e){return new Qm(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,n,i){let r=new km,o=[];for(let a=0,l=this.pluginCallbacks.length;a<l;a++)o.push(this.pluginCallbacks[a](r));r.setPlugins(o),r.setTextureUtils(this.textureUtils),r.writeAsync(e,t,i).catch(n)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,i,r,t)})}},gt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},Om="KHR_mesh_quantization",fi={};fi[Dt]=gt.NEAREST;fi[lr]=gt.NEAREST_MIPMAP_NEAREST;fi[lo]=gt.NEAREST_MIPMAP_LINEAR;fi[Ot]=gt.LINEAR;fi[Ta]=gt.LINEAR_MIPMAP_NEAREST;fi[jn]=gt.LINEAR_MIPMAP_LINEAR;fi[xn]=gt.CLAMP_TO_EDGE;fi[Kn]=gt.REPEAT;fi[Ys]=gt.MIRRORED_REPEAT;var Z_={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},BE=new Ie,K_=12,kE=1179937895,zE=2,$_=8,GE=1313821514,VE=5130562;function Ds(s,e){return s.length===e.length&&s.every(function(t,n){return t===e[n]})}function HE(s){return new TextEncoder().encode(s).buffer}function WE(s){return Ds(s.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function XE(s,e,t){let n={min:new Array(s.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(s.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let i=e;i<e+t;i++)for(let r=0;r<s.itemSize;r++){let o;s.itemSize>4?o=s.array[i*s.itemSize+r]:(r===0?o=s.getX(i):r===1?o=s.getY(i):r===2?o=s.getZ(i):r===3&&(o=s.getW(i)),s.normalized===!0&&(o=Bi.normalize(o,s.array))),n.min[r]=Math.min(n.min[r],o),n.max[r]=Math.max(n.max[r],o)}return n}function J_(s){return Math.ceil(s/4)*4}function Fm(s,e=0){let t=J_(s.byteLength);if(t!==s.byteLength){let n=new Uint8Array(t);if(n.set(new Uint8Array(s)),e!==0)for(let i=s.byteLength;i<t;i++)n[i]=e;return n.buffer}return s}function Bm(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function qE(s,e){if(typeof OffscreenCanvas<"u"&&s instanceof OffscreenCanvas){let t;return e==="image/jpeg"?t=.92:e==="image/webp"&&(t=.8),s.convertToBlob({type:e,quality:t})}else return new Promise(t=>s.toBlob(t,e))}var km=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r188"}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map,normalMaps:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,n={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1,copyright:null},n),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);let i=this,r=i.buffers,o=i.json;n=i.options;let a=i.extensionsUsed,l=i.extensionsRequired,c=new Blob(r,{type:"application/octet-stream"}),h=Object.keys(a),u=Object.keys(l);if(h.length>0&&(o.extensionsUsed=h),u.length>0&&(o.extensionsRequired=u),o.buffers&&o.buffers.length>0&&(o.buffers[0].byteLength=c.size),n.copyright&&(o.asset.copyright=n.copyright),n.binary===!0){let d=new FileReader;d.readAsArrayBuffer(c),d.onloadend=function(){let m=Fm(d.result),f=new DataView(new ArrayBuffer($_));f.setUint32(0,m.byteLength,!0),f.setUint32(4,VE,!0);let _=Fm(HE(JSON.stringify(o)),32),p=new DataView(new ArrayBuffer($_));p.setUint32(0,_.byteLength,!0),p.setUint32(4,GE,!0);let g=new ArrayBuffer(K_),v=new DataView(g);v.setUint32(0,kE,!0),v.setUint32(4,zE,!0);let b=K_+p.byteLength+_.byteLength+f.byteLength+m.byteLength;v.setUint32(8,b,!0);let S=new Blob([g,p,_,f,m],{type:"application/octet-stream"}),A=new FileReader;A.readAsArrayBuffer(S),A.onloadend=function(){t(A.result)}}}else if(o.buffers&&o.buffers.length>0){let d=new FileReader;d.readAsDataURL(c),d.onloadend=function(){let m=d.result;o.buffers[0].uri=m,t(o)}}else t(o)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;let n=this.options,i=this.extensionsUsed;try{let r=JSON.parse(JSON.stringify(e.userData));if(n.includeCustomExtensions&&r.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(let o in r.gltfExtensions)t.extensions[o]=r.gltfExtensions[o],i[o]=!0;delete r.gltfExtensions}Object.keys(r).length>0&&(t.extras=r)}catch(r){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+r.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){let i=new Map;i.set(!0,this.uid++),i.set(!1,this.uid++),this.uids.set(e,i)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;let n=new N;for(let i=0,r=e.count;i<r;i++)if(Math.abs(n.fromBufferAttribute(e,i).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){let t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);let n=e.clone(),i=new N;for(let r=0,o=n.count;r<o;r++)i.fromBufferAttribute(n,r),i.x===0&&i.y===0&&i.z===0?i.setX(1):i.normalize(),n.setXYZ(r,i.x,i.y,i.z);return t.attributesNormalized.set(e,n),n}applyTextureTransform(e,t){let n=!1,i={};(t.offset.x!==0||t.offset.y!==0)&&(i.offset=t.offset.toArray(),n=!0),t.rotation!==0&&(i.rotation=t.rotation,n=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(i.scale=t.repeat.toArray(),n=!0),n&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=i,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function n(m){return m.colorSpace===nn?function(_){return _<.04045?_*.0773993808:Math.pow(_*.9478672986+.0521327014,2.4)}:function(_){return _}}e instanceof xi&&(e=await this.decompressTextureAsync(e)),t instanceof xi&&(t=await this.decompressTextureAsync(t));let i=e?e.image:null,r=t?t.image:null,o=Math.max(i?i.width:0,r?r.width:0),a=Math.max(i?i.height:0,r?r.height:0),l=Bm();l.width=o,l.height=a;let c=l.getContext("2d",{willReadFrequently:!0});c.fillStyle="#00ffff",c.fillRect(0,0,o,a);let h=c.getImageData(0,0,o,a);if(i){c.drawImage(i,0,0,o,a);let m=n(e),f=c.getImageData(0,0,o,a).data;for(let _=2;_<f.length;_+=4)h.data[_]=m(f[_]/256)*256}if(r){c.drawImage(r,0,0,o,a);let m=n(t),f=c.getImageData(0,0,o,a).data;for(let _=1;_<f.length;_+=4)h.data[_]=m(f[_]/256)*256}c.putImageData(h,0,0);let d=(e||t).clone();return d.source=new Ln(l),d.colorSpace=vi,d.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),d}async buildNormalMapTextureAsync(e,t,n){e instanceof xi&&(e=await this.decompressTextureAsync(e));let i=e.image,r=Bm();r.width=i.width,r.height=i.height;let o=r.getContext("2d",{willReadFrequently:!0});o.drawImage(i,0,0,r.width,r.height);let a=o.getImageData(0,0,r.width,r.height),l=a.data;for(let h=0;h<l.length;h+=4)t&&(l[h+0]=255-l[h+0]),n&&(l[h+1]=255-l[h+1]);o.putImageData(a,0,0);let c=e.clone();return c.source=new Ln(r),c}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){let t=this.json,n=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),n.push(e),0}processBufferView(e,t,n,i,r){let o=this.json;o.bufferViews||(o.bufferViews=[]);let a;switch(t){case gt.BYTE:case gt.UNSIGNED_BYTE:a=1;break;case gt.SHORT:case gt.UNSIGNED_SHORT:a=2;break;default:a=4}let l=e.itemSize*a;r===gt.ARRAY_BUFFER&&(l=Math.ceil(l/4)*4);let c=J_(i*l),h=new DataView(new ArrayBuffer(c)),u=0;for(let f=n;f<n+i;f++){for(let _=0;_<e.itemSize;_++){let p;e.itemSize>4?p=e.array[f*e.itemSize+_]:(_===0?p=e.getX(f):_===1?p=e.getY(f):_===2?p=e.getZ(f):_===3&&(p=e.getW(f)),e.normalized===!0&&(p=Bi.normalize(p,e.array))),t===gt.FLOAT?h.setFloat32(u,p,!0):t===gt.INT?h.setInt32(u,p,!0):t===gt.UNSIGNED_INT?h.setUint32(u,p,!0):t===gt.SHORT?h.setInt16(u,p,!0):t===gt.UNSIGNED_SHORT?h.setUint16(u,p,!0):t===gt.BYTE?h.setInt8(u,p):t===gt.UNSIGNED_BYTE&&h.setUint8(u,p),u+=a}u%l!==0&&(u+=l-u%l)}let d={buffer:this.processBuffer(h.buffer),byteOffset:this.byteOffset,byteLength:c};return r!==void 0&&(d.target=r),r===gt.ARRAY_BUFFER&&(d.byteStride=l),this.byteOffset+=c,o.bufferViews.push(d),{id:o.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){let t=this,n=t.json;return n.bufferViews||(n.bufferViews=[]),new Promise(function(i){let r=new FileReader;r.readAsArrayBuffer(e),r.onloadend=function(){let o=Fm(r.result),a={buffer:t.processBuffer(o),byteOffset:t.byteOffset,byteLength:o.byteLength};t.byteOffset+=o.byteLength,i(n.bufferViews.push(a)-1)}})}processAccessor(e,t,n,i){let r=this.json,o={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},a;if(e.array.constructor===Float32Array)a=gt.FLOAT;else if(e.array.constructor===Int32Array)a=gt.INT;else if(e.array.constructor===Uint32Array)a=gt.UNSIGNED_INT;else if(e.array.constructor===Int16Array)a=gt.SHORT;else if(e.array.constructor===Uint16Array)a=gt.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)a=gt.BYTE;else if(e.array.constructor===Uint8Array)a=gt.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(n===void 0&&(n=0),(i===void 0||i===1/0)&&(i=e.count),i===0)return null;let l=XE(e,n,i),c;t!==void 0&&(c=e===t.index?gt.ELEMENT_ARRAY_BUFFER:gt.ARRAY_BUFFER);let h=this.processBufferView(e,a,n,i,c),u={bufferView:h.id,byteOffset:h.byteOffset,componentType:a,count:i,max:l.max,min:l.min,type:o[e.itemSize]};return e.normalized===!0&&(u.normalized=!0),r.accessors||(r.accessors=[]),r.accessors.push(u)-1}processImage(e,t,n,i="image/png"){if(e!==null){let r=this,o=r.cache,a=r.json,l=r.options,c=r.pending;o.images.has(e)||o.images.set(e,{});let h=o.images.get(e),u=i+":flipY/"+n.toString();if(h[u]!==void 0)return h[u];a.images||(a.images=[]);let d={mimeType:i},m=Bm();m.width=Math.min(e.width,l.maxTextureSize),m.height=Math.min(e.height,l.maxTextureSize);let f=m.getContext("2d",{willReadFrequently:!0});if(n===!0&&(f.translate(0,m.height),f.scale(1,-1)),e.data!==void 0){t!==_n&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>l.maxTextureSize||e.height>l.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);let p=new Uint8ClampedArray(e.height*e.width*4);for(let g=0;g<p.length;g+=4)p[g+0]=e.data[g+0],p[g+1]=e.data[g+1],p[g+2]=e.data[g+2],p[g+3]=e.data[g+3];f.putImageData(new ImageData(p,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)f.drawImage(e,0,0,m.width,m.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");l.binary===!0?c.push(qE(m,i).then(p=>r.processBufferViewImage(p)).then(p=>{d.bufferView=p})):d.uri=Nr.getDataURL(m,i);let _=a.images.push(d)-1;return h[u]=_,_}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){let t=this.json;t.samplers||(t.samplers=[]);let n={magFilter:fi[e.magFilter],minFilter:fi[e.minFilter],wrapS:fi[e.wrapS],wrapT:fi[e.wrapT]};return t.samplers.push(n)-1}async processTextureAsync(e){let n=this.options,i=this.cache,r=this.json;if(i.textures.has(e))return i.textures.get(e);r.textures||(r.textures=[]),e instanceof xi&&(e=await this.decompressTextureAsync(e,n.maxTextureSize));let o=e.userData.mimeType,a=this.processImage(e.image,e.format,e.flipY,o),l={sampler:this.processSampler(e)};o==="image/webp"?(l.extensions=l.extensions||{},l.extensions.EXT_texture_webp={source:a},this.extensionsUsed.EXT_texture_webp=!0,this.extensionsRequired.EXT_texture_webp=!0):l.source=a,e.name&&(l.name=e.name),await this._invokeAllAsync(async function(h){h.writeTexture&&await h.writeTexture(e,l)});let c=r.textures.push(l)-1;return i.textures.set(e,c),c}async processMaterialAsync(e,t){let n=this.cache,i=this.json,r=t!==void 0&&t.hasAttribute("tangent"),o=e.normalMap?e.uuid+":"+r:e.uuid;if(n.materials.has(o))return n.materials.get(o);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;i.materials||(i.materials=[]);let a={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let l=e.color.toArray().concat([e.opacity]);if(Ds(l,[1,1,1,1])||(a.pbrMetallicRoughness.baseColorFactor=l),e.isMeshStandardMaterial?(a.pbrMetallicRoughness.metallicFactor=e.metalness,a.pbrMetallicRoughness.roughnessFactor=e.roughness):(a.pbrMetallicRoughness.metallicFactor=0,a.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){let h=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),u={index:await this.processTextureAsync(h),texCoord:h.channel};this.applyTextureTransform(u,h),a.pbrMetallicRoughness.metallicRoughnessTexture=u}if(e.map){let h={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(h,e.map),a.pbrMetallicRoughness.baseColorTexture=h}if(e.emissive){let h=e.emissive;if(Math.max(h.r,h.g,h.b)>0&&(a.emissiveFactor=e.emissive.toArray()),e.emissiveMap){let d={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(d,e.emissiveMap),a.emissiveTexture=d}}if(e.normalMap){let h=e.normalScale,u=h.x<0,d=r?h.y<0:h.y>0,m=e.normalMap;if(u||d){n.normalMaps.has(e.normalMap)===!1&&n.normalMaps.set(e.normalMap,{});let _=n.normalMaps.get(e.normalMap),p=`${u}:${d}`;_[p]===void 0&&(_[p]=await this.buildNormalMapTextureAsync(e.normalMap,u,d)),m=_[p]}let f={index:await this.processTextureAsync(m),texCoord:e.normalMap.channel};Math.abs(h.x)!==1&&(f.scale=Math.abs(h.x)),this.applyTextureTransform(f,e.normalMap),a.normalTexture=f}if(e.aoMap){let h={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(h.strength=e.aoMapIntensity),this.applyTextureTransform(h,e.aoMap),a.occlusionTexture=h}e.transparent?a.alphaMode="BLEND":e.alphaTest>0&&(a.alphaMode="MASK",a.alphaCutoff=e.alphaTest),e.side===an&&(a.doubleSided=!0),e.name!==""&&(a.name=e.name),this.serializeUserData(e,a),await this._invokeAllAsync(async function(h){h.writeMaterialAsync&&await h.writeMaterialAsync(e,a)});let c=i.materials.push(a)-1;return n.materials.set(o,c),c}async processMeshAsync(e){let t=this.cache,n=this.json,i=[e.geometry.uuid];if(Array.isArray(e.material))for(let S=0,A=e.material.length;S<A;S++)i.push(e.material[S].uuid);else i.push(e.material.uuid);let r=i.join(":");if(t.meshes.has(r))return t.meshes.get(r);let o=e.geometry,a;e.isLineSegments?a=gt.LINES:e.isLineLoop?a=gt.LINE_LOOP:e.isLine?a=gt.LINE_STRIP:e.isPoints?a=gt.POINTS:a=e.material.wireframe?gt.LINES:gt.TRIANGLES;let l={},c={},h=[],u=[],d={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},m=o.getAttribute("normal");m!==void 0&&!this.isNormalizedNormalAttribute(m)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),o.setAttribute("normal",this.createNormalizedNormalAttribute(m)));let f=null;for(let S in o.attributes){if(S.slice(0,5)==="morph")continue;let A=o.attributes[S];if(S=d[S]||S.toUpperCase(),!/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(S)&&!S.startsWith("_")&&(S="_"+S),t.attributes.has(this.getUID(A))){c[S]=t.attributes.get(this.getUID(A));continue}f=null;let M=A.array;S==="JOINTS_0"&&!(M instanceof Uint16Array)&&!(M instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),f=dr.Utils.toTypedBufferAttribute(A,Uint16Array)):(M instanceof Uint32Array||M instanceof Int32Array)&&!S.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${S}" converted to type FLOAT.`),f=dr.Utils.toTypedBufferAttribute(A,Float32Array));let w=this.processAccessor(f||A,o);w!==null&&(S.startsWith("_")||this.detectMeshQuantization(S,A),c[S]=w,t.attributes.set(this.getUID(A),w))}if(m!==void 0&&o.setAttribute("normal",m),Object.keys(c).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){let S=[],A=[],T={};if(e.morphTargetDictionary!==void 0)for(let M in e.morphTargetDictionary)T[e.morphTargetDictionary[M]]=M;for(let M=0;M<e.morphTargetInfluences.length;++M){let w={},D=!1;for(let C in o.morphAttributes){if(C!=="position"&&C!=="normal"){D||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),D=!0);continue}let B=o.morphAttributes[C][M],F=C.toUpperCase(),k=o.attributes[C];if(t.attributes.has(this.getUID(B,!0))){w[F]=t.attributes.get(this.getUID(B,!0));continue}let X=B.clone();if(!o.morphTargetsRelative)for(let $=0,te=B.count;$<te;$++)for(let J=0;J<B.itemSize;J++)J===0&&X.setX($,B.getX($)-k.getX($)),J===1&&X.setY($,B.getY($)-k.getY($)),J===2&&X.setZ($,B.getZ($)-k.getZ($)),J===3&&X.setW($,B.getW($)-k.getW($));w[F]=this.processAccessor(X,o),t.attributes.set(this.getUID(k,!0),w[F])}u.push(w),S.push(e.morphTargetInfluences[M]),e.morphTargetDictionary!==void 0&&A.push(T[M])}l.weights=S,A.length>0&&(l.extras={},l.extras.targetNames=A)}let _=Array.isArray(e.material);if(_&&o.groups.length===0)return null;let p=!1;if(_&&o.index===null){let S=[];for(let A=0,T=o.attributes.position.count;A<T;A++)S[A]=A;o.setIndex(S),p=!0}let g=_?e.material:[e.material],v=_?o.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let S=0,A=v.length;S<A;S++){let T={mode:a,attributes:c};if(this.serializeUserData(o,T),u.length>0&&(T.targets=u),o.index!==null){let w=this.getUID(o.index);(v[S].start!==void 0||v[S].count!==void 0)&&(w+=":"+v[S].start+":"+v[S].count),t.attributes.has(w)?T.indices=t.attributes.get(w):(T.indices=this.processAccessor(o.index,o,v[S].start,v[S].count),t.attributes.set(w,T.indices)),T.indices===null&&delete T.indices}let M=await this.processMaterialAsync(g[v[S].materialIndex],o);M!==null&&(T.material=M),h.push(T)}p===!0&&o.setIndex(null),l.primitives=h,n.meshes||(n.meshes=[]),await this._invokeAllAsync(function(S){S.writeMesh&&S.writeMesh(e,l)});let b=n.meshes.push(l)-1;return t.meshes.set(r,b),b}detectMeshQuantization(e,t){if(this.extensionsUsed[Om])return;let n;switch(t.array.constructor){case Int8Array:n="byte";break;case Uint8Array:n="unsigned byte";break;case Int16Array:n="short";break;case Uint16Array:n="unsigned short";break;default:return}t.normalized&&(n+=" normalized");let i=e.split("_",1)[0];Y_[i]&&Y_[i].includes(n)&&(this.extensionsUsed[Om]=!0,this.extensionsRequired[Om]=!0)}processCamera(e){let t=this.json;t.cameras||(t.cameras=[]);let n=e.isOrthographicCamera,i={type:n?"orthographic":"perspective"};return n?i.orthographic={xmag:(e.right-e.left)/(2*e.zoom),ymag:(e.top-e.bottom)/(2*e.zoom),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:i.perspective={aspectRatio:e.aspect,yfov:Bi.degToRad(e.getEffectiveFOV()),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(i.name=e.name),t.cameras.push(i)-1}processAnimation(e,t){let n=this.json,i=this.nodeMap;n.animations||(n.animations=[]),e=dr.Utils.mergeMorphTargetTracks(e.clone(),t);let r=e.tracks,o=[],a=[];for(let c=0;c<r.length;++c){let h=r[c],u=Mt.parseTrackName(h.name),d=Mt.findNode(t,u.nodeName),m=Z_[u.propertyName];if(u.objectName==="bones"&&(d.isSkinnedMesh===!0?d=d.skeleton.getBoneByName(u.objectIndex):d=void 0),!d||!m){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',h.name);continue}let f=1,_=h.values.length/h.times.length;m===Z_.morphTargetInfluences&&(_/=d.morphTargetInfluences.length);let p;h.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(p="CUBICSPLINE",_/=3):h.getInterpolation()===Zs?p="STEP":p="LINEAR",a.push({input:this.processAccessor(new ot(h.times,f)),output:this.processAccessor(new ot(h.values,_)),interpolation:p}),o.push({sampler:a.length-1,target:{node:i.get(d),path:m}})}let l={name:e.name||"clip_"+n.animations.length,samplers:a,channels:o};return this.serializeUserData(e,l),n.animations.push(l),n.animations.length-1}processSkin(e){let t=this.json,n=this.nodeMap,i=t.nodes[n.get(e)],r=e.skeleton;if(r===void 0)return null;let o=e.skeleton.bones[0];if(o===void 0)return null;let a=[],l=new Float32Array(r.bones.length*16),c=new qe;for(let u=0;u<r.bones.length;++u)a.push(n.get(r.bones[u])),c.copy(r.boneInverses[u]),c.multiply(e.bindMatrix).toArray(l,u*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new ot(l,16)),joints:a,skeleton:n.get(o)}),i.skin=t.skins.length-1}async processNodeAsync(e){let t=this.json,n=this.options,i=this.nodeMap;if(t.nodes||(t.nodes=[]),e.pivot!==null)return await this._processNodeWithPivotAsync(e);let r={};if(n.trs){let a=e.quaternion.toArray(),l=e.position.toArray(),c=e.scale.toArray();Ds(a,[0,0,0,1])||(r.rotation=a),Ds(l,[0,0,0])||(r.translation=l),Ds(c,[1,1,1])||(r.scale=c)}else e.matrixAutoUpdate&&e.updateMatrix(),WE(e.matrix)===!1&&(r.matrix=e.matrix.elements);if(e.name!==""&&(r.name=String(e.name)),this.serializeUserData(e,r),e.isMesh||e.isLine||e.isPoints){let a=await this.processMeshAsync(e);a!==null&&(r.mesh=a)}else e.isCamera&&(r.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let o=t.nodes.push(r)-1;if(i.set(e,o),e.children.length>0){let a=[];for(let l=0,c=e.children.length;l<c;l++){let h=e.children[l];if(h.visible||n.onlyVisible===!1){let u=await this.processNodeAsync(h);u!==null&&a.push(u)}}a.length>0&&(r.children=a)}return await this._invokeAllAsync(function(a){a.writeNode&&a.writeNode(e,r)}),o}async _processNodeWithPivotAsync(e){let t=this.json,n=this.options,i=this.nodeMap,r=e.pivot,o={},a=e.quaternion.toArray(),l=[e.position.x+r.x,e.position.y+r.y,e.position.z+r.z],c=e.scale.toArray();Ds(a,[0,0,0,1])||(o.rotation=a),Ds(l,[0,0,0])||(o.translation=l),Ds(c,[1,1,1])||(o.scale=c),o.extras={pivot:r.toArray()},e.name!==""&&(o.name=String(e.name)),this.serializeUserData(e,o);let h=t.nodes.push(o)-1;i.set(e,h);let u={},d=[-r.x,-r.y,-r.z];if(Ds(d,[0,0,0])||(u.translation=d),e.isMesh||e.isLine||e.isPoints){let _=await this.processMeshAsync(e);_!==null&&(u.mesh=_)}else e.isCamera&&(u.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let f=[t.nodes.push(u)-1];if(e.children.length>0){let _=[];for(let p=0,g=e.children.length;p<g;p++){let v=e.children[p];if(v.visible||n.onlyVisible===!1){let b=await this.processNodeAsync(v);b!==null&&_.push(b)}}_.length>0&&(u.children=_)}return o.children=f,await this._invokeAllAsync(function(_){_.writeNode&&_.writeNode(e,o)}),h}async processSceneAsync(e){let t=this.json,n=this.options;t.scenes||(t.scenes=[],t.scene=0);let i={};e.name!==""&&(i.name=e.name),t.scenes.push(i);let r=[];for(let o=0,a=e.children.length;o<a;o++){let l=e.children[o];if(l.visible||n.onlyVisible===!1){let c=await this.processNodeAsync(l);c!==null&&r.push(c)}}r.length>0&&(i.nodes=r),this.serializeUserData(e,i)}async processObjectsAsync(e){let t=new Js;t.name="AuxScene";for(let n=0;n<e.length;n++)t.children.push(e[n]);await this.processSceneAsync(t)}async processInputAsync(e){let t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(i){i.beforeParse&&i.beforeParse(e)});let n=[];for(let i=0;i<e.length;i++)e[i]instanceof Js?await this.processSceneAsync(e[i]):n.push(e[i]);n.length>0&&await this.processObjectsAsync(n);for(let i=0;i<this.skins.length;++i)this.processSkin(this.skins[i]);if(e.length===1)for(let i=0;i<t.animations.length;++i)this.processAnimation(t.animations[i],e[0]);else for(let i=0;i<e.length;i++){let r=t.animations[i]||[];for(let o=0;o<r.length;++o)this.processAnimation(r[o],e[i])}await this._invokeAllAsync(function(i){i.afterParse&&i.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,n=this.plugins.length;t<n;t++)await e(this.plugins[t])}},zm=class{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}let n=this.writer,i=n.json,r=n.extensionsUsed,o={};e.name&&(o.name=e.name),o.color=e.color.toArray(),o.intensity=e.intensity,e.isDirectionalLight?o.type="directional":e.isPointLight?(o.type="point",e.distance>0&&(o.range=e.distance)):e.isSpotLight&&(o.type="spot",e.distance>0&&(o.range=e.distance),o.spot={},o.spot.innerConeAngle=(1-e.penumbra)*e.angle,o.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),r[this.name]||(i.extensions=i.extensions||{},i.extensions[this.name]={lights:[]},r[this.name]=!0);let a=i.extensions[this.name].lights;a.push(o),t.extensions=t.extensions||{},t.extensions[this.name]={light:a.length-1}}},Gm=class{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;let i=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},i[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}},Vm=class{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;let n=this.writer,i=n.extensionsUsed,r={};if(r.clearcoatFactor=e.clearcoat,e.clearcoatMap){let o={index:await n.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};n.applyTextureTransform(o,e.clearcoatMap),r.clearcoatTexture=o}if(r.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){let o={index:await n.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};n.applyTextureTransform(o,e.clearcoatRoughnessMap),r.clearcoatRoughnessTexture=o}if(e.clearcoatNormalMap){let o={index:await n.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(o.scale=e.clearcoatNormalScale.x),n.applyTextureTransform(o,e.clearcoatNormalMap),r.clearcoatNormalTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}},Hm=class{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;let i=this.writer.extensionsUsed,r={};r.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}},Wm=class{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;let n=this.writer,i=n.extensionsUsed,r={};if(r.iridescenceFactor=e.iridescence,e.iridescenceMap){let o={index:await n.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};n.applyTextureTransform(o,e.iridescenceMap),r.iridescenceTexture=o}if(r.iridescenceIor=e.iridescenceIOR,r.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,r.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,e.iridescenceThicknessMap){let o={index:await n.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};n.applyTextureTransform(o,e.iridescenceThicknessMap),r.iridescenceThicknessTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}},Xm=class{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,i=n.extensionsUsed,r={};if(r.transmissionFactor=e.transmission,e.transmissionMap){let o={index:await n.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};n.applyTextureTransform(o,e.transmissionMap),r.transmissionTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}},qm=class{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,i=n.extensionsUsed,r={};if(r.thicknessFactor=e.thickness,e.thicknessMap){let o={index:await n.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};n.applyTextureTransform(o,e.thicknessMap),r.thicknessTexture=o}e.attenuationDistance!==1/0&&(r.attenuationDistance=e.attenuationDistance),r.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}},Ym=class{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;let i=this.writer.extensionsUsed,r={};r.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}},Zm=class{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(BE)&&!e.specularIntensityMap&&!e.specularColorMap)return;let n=this.writer,i=n.extensionsUsed,r={};if(e.specularIntensityMap){let o={index:await n.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};n.applyTextureTransform(o,e.specularIntensityMap),r.specularTexture=o}if(e.specularColorMap){let o={index:await n.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};n.applyTextureTransform(o,e.specularColorMap),r.specularColorTexture=o}r.specularFactor=e.specularIntensity,r.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}},Km=class{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;let n=this.writer,i=n.extensionsUsed,r={};if(e.sheenRoughnessMap){let o={index:await n.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};n.applyTextureTransform(o,e.sheenRoughnessMap),r.sheenRoughnessTexture=o}if(e.sheenColorMap){let o={index:await n.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};n.applyTextureTransform(o,e.sheenColorMap),r.sheenColorTexture=o}r.sheenRoughnessFactor=e.sheenRoughness,r.sheenColorFactor=e.sheenColor.clone().multiplyScalar(e.sheen).toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}},$m=class{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;let n=this.writer,i=n.extensionsUsed,r={};if(e.anisotropyMap){let o={index:await n.processTextureAsync(e.anisotropyMap),texCoord:e.anisotropyMap.channel};n.applyTextureTransform(o,e.anisotropyMap),r.anisotropyTexture=o}r.anisotropyStrength=e.anisotropy,r.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}},Jm=class{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;let i=this.writer.extensionsUsed,r={};r.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}},jm=class{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;let n=this.writer,i=n.extensionsUsed,r={};if(e.bumpMap){let o={index:await n.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};n.applyTextureTransform(o,e.bumpMap),r.bumpTexture=o}r.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}},Qm=class{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;let n=this.writer,i=e,r=new Float32Array(i.count*3),o=new Float32Array(i.count*4),a=new Float32Array(i.count*3),l=i.instanceColor?new Float32Array(i.count*3):null,c=new qe,h=new N,u=new Gt,d=new N,m=new Ie;for(let _=0;_<i.count;_++)i.getMatrixAt(_,c),c.decompose(h,u,d),h.toArray(r,_*3),u.toArray(o,_*4),d.toArray(a,_*3),l!==null&&(i.getColorAt(_,m),m.toArray(l,_*3));let f={TRANSLATION:n.processAccessor(new ot(r,3)),ROTATION:n.processAccessor(new ot(o,4)),SCALE:n.processAccessor(new ot(a,3))};l!==null&&(f._COLOR_0=n.processAccessor(new ot(l,3))),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:f},n.extensionsUsed[this.name]=!0,n.extensionsRequired[this.name]=!0}};dr.Utils={insertKeyframe:function(s,e){let n=s.getValueSize(),i=new s.TimeBufferType(s.times.length+1),r=new s.ValueBufferType(s.values.length+n),o=s.createInterpolant(new s.ValueBufferType(n)),a;if(s.times.length===0){i[0]=e;for(let l=0;l<n;l++)r[l]=0;a=0}else if(e<s.times[0]){if(Math.abs(s.times[0]-e)<.001)return 0;i[0]=e,i.set(s.times,1),r.set(o.evaluate(e),0),r.set(s.values,n),a=0}else if(e>s.times[s.times.length-1]){if(Math.abs(s.times[s.times.length-1]-e)<.001)return s.times.length-1;i[i.length-1]=e,i.set(s.times,0),r.set(s.values,0),r.set(o.evaluate(e),s.values.length),a=i.length-1}else for(let l=0;l<s.times.length;l++){if(Math.abs(s.times[l]-e)<.001)return l;if(s.times[l]<e&&s.times[l+1]>e){i.set(s.times.slice(0,l+1),0),i[l+1]=e,i.set(s.times.slice(l+1),l+2),r.set(s.values.slice(0,(l+1)*n),0),r.set(o.evaluate(e),(l+1)*n),r.set(s.values.slice((l+1)*n),(l+2)*n),a=l+1;break}}return s.times=i,s.values=r,a},mergeMorphTargetTracks:function(s,e){let t=[],n={},i=s.tracks;for(let r=0;r<i.length;++r){let o=i[r],a=Mt.parseTrackName(o.name),l=Mt.findNode(e,a.nodeName);if(a.propertyName!=="morphTargetInfluences"||a.propertyIndex===void 0){t.push(o);continue}if(o.createInterpolant!==o.InterpolantFactoryMethodDiscrete&&o.createInterpolant!==o.InterpolantFactoryMethodLinear){if(o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),o=o.clone(),o.setInterpolation(Lr)}let c=l.morphTargetInfluences.length,h=l.morphTargetDictionary[a.propertyIndex];if(h===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+a.propertyIndex);let u;if(n[l.uuid]===void 0){u=o.clone();let m=new u.ValueBufferType(c*u.times.length);for(let f=0;f<u.times.length;f++)m[f*c+h]=u.values[f];u.name=(a.nodeName||"")+".morphTargetInfluences",u.values=m,n[l.uuid]=u,t.push(u);continue}let d=o.createInterpolant(new o.ValueBufferType(1));u=n[l.uuid];for(let m=0;m<u.times.length;m++)u.values[m*c+h]=d.evaluate(u.times[m]);for(let m=0;m<o.times.length;m++){let f=this.insertKeyframe(u,o.times[m]);u.values[f*c+h]=o.values[m]}}return s.tracks=t,s},toTypedBufferAttribute:function(s,e){let t=new ot(new e(s.count*s.itemSize),s.itemSize,!1);if(!s.normalized&&!s.isInterleavedBufferAttribute)return t.array.set(s.array),t;for(let n=0,i=s.count;n<i;n++)for(let r=0;r<s.itemSize;r++)t.setComponent(n,r,s.getComponent(n,r));return t}};var Lt=new ue.Group;Lt.name="RumahPompa";Lt.rotation.y=-Math.atan2(.893,.45);Lt.position.set(1.386,0,-2.01);var ni=(s,e,t)=>(Lt.updateMatrixWorld(),U(s,e,t).applyMatrix4(Lt.matrixWorld)),du=(s,e,t,n,i,r,o=[])=>{let a=new ue.Shape([[-n,i],[-t,i],[-t,r],[-n,r]].map(c=>new ue.Vector2(...c)));o.forEach(c=>a.holes.push(new ue.Path([[-c[1],c[2]],[-c[0],c[2]],[-c[0],c[3]],[-c[1],c[3]]].map(h=>new ue.Vector2(...h)))));let l=new ue.ExtrudeGeometry(a,{depth:e-s,bevelEnabled:!1});return l.rotateY(Math.PI/2),l.translate(s,0,0),l},fu=(s,e,t,n,i,r,o=[])=>{let a=new ue.Shape([[t,i],[n,i],[n,r],[t,r]].map(c=>new ue.Vector2(...c)));o.forEach(c=>a.holes.push(new ue.Path([[c[0],c[2]],[c[1],c[2]],[c[1],c[3]],[c[0],c[3]]].map(h=>new ue.Vector2(...h)))));let l=new ue.ExtrudeGeometry(a,{depth:e-s,bevelEnabled:!1});return l.translate(0,0,s),l},Ns=(s,e,t,n,i,r=0)=>{let o=e[0]-s[0],a=e[1]-s[1],l=Math.hypot(o,a),c=-a/l,h=o/l,u=t/2;return bn([[s[0]+c*(r-u),s[1]+h*(r-u)],[e[0]+c*(r-u),e[1]+h*(r-u)],[e[0]+c*(r+u),e[1]+h*(r+u)],[s[0]+c*(r+u),s[1]+h*(r+u)]],n,i)},e0=(s,e,t=!1)=>{let n=e.clone().sub(s),i=n.length(),r=[me(0,i,-.1,-.092,-.05,.05),me(0,i,.092,.1,-.05,.05),me(0,i,-.092,.092,-.0035,.0035)],o=new ue.Quaternion,a=n.normalize(),l=t?U(...t):U(0,1,0),c=a.clone().cross(l).normalize(),h=new ue.Matrix4().makeBasis(a,l,c).setPosition(s);return r.map(u=>u.applyMatrix4(h))},pu=[[3.15,-.1],[5.1,-.1],[3.15,2],[3.15,4.09],[5.1,4.09]],Us=[7.25,1.99],YE=[[2.606,-.644],[5.383,-.644],[8.55,2.52],[5.69,5.383],[1.856,5.383],[1.856,2.744],[2.606,2.744]],t0=[[2.686,-.564],[5.35,-.564],[8.437,2.52],[5.657,5.303],[1.936,5.303],[1.936,2.824],[2.686,2.824]],j_=[[3.05,4.19],[3.05,5.18],[5.61,5.18],[8.09,2.71],[7.39,1.99],[5.19,4.19]],n0=[.63,1.85];function Q_(){let s=(a,l)=>as(a,Lt,{new:!0,...l});{let a=s("inletA",{name:"Inlet-A",sheet:"05, 06, 09, 18",desc:"Bak tangkap utama. Menerima air saluran terbuka dari underpass, lalu meneruskannya lewat dua mulut 0,60 m ke ruang pompa.",dims:[["Luar","3,20 \xD7 1,25 m"],["Dalam","2,80 \xD7 0,80 m, dalam 1,00 m"],["Dasar","3,40 \xD7 1,45 m, tebal 0,20 m"],["Tulangan","\xD812-15 / \xD810-15"]],ex:[-2.2,0,0]});O(a,me(-2.8,-1.35,-1.2,-1,-.45,2.95),"concreteNew"),O(a,me(-2.8,-1.35,-1.25,-1.2,-.45,2.95),"sand"),O(a,du(-2.7,-2.5,-.35,2.85,-1,0,[[.65,1.85,-.98,-.2]]),"concreteNew"),O(a,du(-1.7,-1.45,-.35,2.85,-1,0,[[.17,.77,-.98,-.02],[1.72,2.32,-.98,-.02]]),"concreteNew"),O(a,me(-2.5,-1.7,-1,0,-.35,-.15),"concreteNew"),O(a,me(-2.5,-1.7,-1,0,2.65,2.85),"concreteNew");for(let l of[.55,1.25,1.95])O(a,me(-2.5,-1.7,-.2,-.03,l-.1,l+.1),"concreteNew")}{let a=s("inletB",{name:"Inlet-B",sheet:"05, 06, 09, 18",desc:"Bak tangkap kedua di sisi Jalan Cibaduyut. Menangkap limpasan permukaan jalan langsung lewat kisi baja.",dims:[["Luar","1,75 \xD7 1,25 m"],["Dalam","1,35 \xD7 0,80 m, dalam 1,00 m"],["Dasar","1,95 \xD7 1,45 m, tebal 0,20 m"]],ex:[0,0,2.4]});O(a,me(-.49,1.46,-1.2,-1,3.25,4.7),"concreteNew"),O(a,me(-.49,1.46,-1.25,-1.2,3.25,4.7),"sand"),O(a,fu(3.35,3.6,-.39,1.36,-1,0,[[.17,.77,-.98,-.02]]),"concreteNew"),O(a,me(-.39,1.36,-1,0,4.4,4.6),"concreteNew"),O(a,me(-.39,-.19,-1,0,3.6,4.4),"concreteNew"),O(a,me(1.16,1.36,-1,0,3.6,4.4),"concreteNew")}{let a=s("stub",{name:"Saluran penghubung inlet",sheet:"05, 07, 19",desc:"Saluran beton yang meneruskan air dari inlet ke ruang pompa. Pada usulan ini dibiarkan terbuka.",dims:[["Bersih","0,60 \xD7 0,80 m"],["Dinding & dasar","tebal 0,20 m"],["Tulangan","\xD810-20"]],ex:[-1.1,0,0]});for(let l of[.47,2.02])O(a,me(-1.45,-.25,-1.2,-1,l-.5,l+.5),"concreteNew"),O(a,me(-1.45,-.25,-1,0,l-.5,l-.3),"concreteNew"),O(a,me(-1.45,-.25,-1,0,l+.3,l+.5),"concreteNew");O(a,me(-.03,.97,-1.2,-1,2.75,3.35),"concreteNew"),O(a,me(-.03,.17,-1,0,2.75,3.35),"concreteNew"),O(a,me(.77,.97,-1,0,2.75,3.35),"concreteNew")}{let a=s("tutupStub",{name:"Tutup saluran (gambar 2022)",sheet:"19",desc:"Pelat penutup U-ditch pada gambar 2022. Tidak dipakai pada usulan saluran terbuka.",dims:[["Tebal","0,14 m"]],ex:[-1.1,.8,0],only:"pipa"});for(let l of[.47,2.02])for(let c of[-1.45,-.85])O(a,me(c+.01,c+.59,.005,.14,l-.5,l+.5),"concrete");O(a,me(-.03,.97,.005,.14,2.76,3.34),"concrete")}{let a=s("kisi",{name:"Kisi tutup inlet A & B",sheet:"19",desc:"Kisi baja siku yang kuat dilalui kendaraan dan dapat diangkat untuk pembersihan.",dims:[["Tutup A","4 panel 0,78 \xD7 0,53 m"],["Tutup B","1 panel 1,33 \xD7 0,78 m"],["Rangka","siku 100\xD7100\xD710"],["Bilah","siku 50\xD750\xD75"],["Penopang","kanal C 75\xD740\xD75"]],ex:[-2.2,1.3,0]}),l=(c,h,u,d,m)=>{if(O(a,me(c,h,-.02,.012,u-.05,u),"steelDark"),O(a,me(c,h,-.02,.012,d,d+.05),"steelDark"),O(a,me(c-.05,c,-.02,.012,u-.05,d+.05),"steelDark"),O(a,me(h,h+.05,-.02,.012,u-.05,d+.05),"steelDark"),m)for(let f=u+.03;f<d;f+=.062)O(a,me(c,h,-.03,.008,f,f+.028),"steel");else for(let f=c+.03;f<h;f+=.062)O(a,me(f,f+.028,-.03,.008,u,d),"steel");for(let f of[.32,.68])m?O(a,me(c+(h-c)*f-.02,c+(h-c)*f+.02,-.1,-.03,u,d),"steelDark"):O(a,me(c,h,-.1,-.03,u+(d-u)*f-.02,u+(d-u)*f+.02),"steelDark")};for(let c of[-.15,.6,1.35,2.1])l(-2.49,-1.71,c+.01,c+.54,!0);l(-.18,1.15,3.61,4.39,!1)}{let a=s("saringan",{name:"Saringan sampah",sheet:"06, 09, 19",desc:"Tiga saringan tegak menahan sampah sebelum air masuk ruang pompa.",dims:[["Ukuran","0,70 \xD7 1,05 m"],["Bilah","plat 50\xD710 mm, jarak 0,10 m"],["Rangka","siku 50\xD750\xD75"],["Jumlah","2 di Inlet-A, 1 di Inlet-B"]],ex:[-1.7,1.5,.6]}),l=(c,h,u)=>{let d=(m,f,_,p,g,v,b)=>O(a,u?me(c+g,c+v,_,p,h+m,h+f):me(c+m,c+f,_,p,h+g,h+v),b);d(0,.05,-1,.05,0,.05,"steelDark"),d(.65,.7,-1,.05,0,.05,"steelDark"),d(.05,.65,-1,-.95,0,.05,"steelDark"),d(.05,.65,0,.05,0,.05,"steelDark");for(let m=0;m<6;m++)d(.095+m*.1,.105+m*.1,-.95,0,0,.05,"galv")};l(-1.76,.12,!0),l(-1.76,1.67,!0),l(.12,3.61,!1)}{let a=s("chamber",{name:"Ruang pompa (groundtank)",sheet:"05\u201310, 14, 15",desc:"Bak beton bertulang bawah tanah tempat dua pompa celup. Air masuk dari inlet dan jatuh ke dasar bak sebelum dipompa.",dims:[["Dalam","2,80 \xD7 2,50 m"],["Luar","3,30 \xD7 3,00 m"],["Dalam bak","3,39 m di bawah muka jalan"],["Dinding","0,25 m, tulangan \xD812-15 dua lapis"],["Kolom K.2","25/25, 8-\xD816"],["Balok BLK.2 & sloof SL.2","25/40, 8-\xD816"]],ex:[0,-1.6,0]});O(a,du(-.25,0,-.25,2.75,-3.65,.5,[[.17,.77,-1,-.02],[1.72,2.32,-1,-.02]]),"concrete"),O(a,du(2.8,3.05,-.25,2.75,-3.65,.5),"concrete"),O(a,fu(-.25,0,0,2.8,-3.65,.5,[[1.9,2.5,-1,-.3]]),"concrete"),O(a,fu(2.5,2.75,0,2.8,-3.65,.5,[[.17,.77,-1,-.02]]),"concrete"),O(a,me(0,2.8,-3.64,-3.39,0,2.5),"concrete")}{let a=s("fondasi",{name:"Fondasi telapak & pasangan batu",sheet:"11",desc:"Fondasi telapak T1\u2013T4 di bawah kolom, dan fondasi batu menerus di bawah dinding ruang panel.",dims:[["T1","0,80 \xD7 0,80 \xD7 0,30 m"],["T2","0,80 \xD7 0,60 \xD7 0,30 m"],["T3","0,70 \xD7 0,70 \xD7 0,30 m"],["T4","0,60 \xD7 0,50 \xD7 0,30 m"],["Pasangan batu","lebar 0,60\u20130,80 m, tinggi 1,00 m"],["Urugan pasir","5 cm"]],ex:[0,-3,0]}),l=(h,u,d,m,f,_=0)=>{O(a,Wt(h,f-.15,u,d,.3,m,_),"concrete"),O(a,Wt(h,f-.325,u,d,.05,m,_),"sand")};for(let h of[-.125,2.925])for(let u of[-.125,2.625])l(h,u,.7,.7,-3.65);l(5.1,-.1,.8,.8,-1.2),l(5.1,4.09,.8,.8,-1.2),l(3.15,4.09,.8,.8,-1.2),l(Us[0],Us[1],.8,.8,-1.2,Math.PI/4),l(3.35,-.1,.6,.8,-1.2),l(3.35,2,.6,.7,-1.2),l(-.55,1.25,.6,.5,-1.2),l(1.6,-.56,.5,.6,-1.2),l(1.6,3.03,.5,.6,-1.2),l(3.35,1.25,.6,.5,-1.2);let c=(h,u,d=0)=>{let m=u[0]-h[0],f=u[1]-h[1],_=Math.hypot(m,f),p=-f/_,g=m/_,v=b=>[[-.3+d,-1.2],[.3+d,-1.2],[.3+d,-.9],[.15+d,-.2],[-.15+d,-.2],[-.3+d,-.9]].map(([S,A])=>U(b[0]+p*S,A,b[1]+g*S));O(a,ft([v(h),v(u)],!0,!0),"stone")};c([3.36,.3],[3.36,3.7]),c([3.75,-.1],[4.7,-.1]),c([3.55,4.09],[4.7,4.09]),c([5.42,.21],[6.95,1.7]),c([6.95,2.29],[5.42,3.78])}{let a=s("kolom",{name:"Kolom, sloof & balok ruang panel",sheet:"11, 12, 13",desc:"Rangka beton bertulang ruang panel.",dims:[["K.1","20/20, 4-\xD816"],["K.4","15/15, 4-\xD812"],["SL.1","15/20, 6-\xD816"],["BLK.1","15/20, 8-\xD816"],["Sengkang","\xD810-10"]],ex:[1.6,0,0]});for(let[c,h]of pu)O(a,me(c-.1,c+.1,-1.2,3.8,h-.1,h+.1),"concrete");O(a,Wt(Us[0],1.3,Us[1],.2,5,.2,Math.PI/4),"concrete"),O(a,me(3.74,3.89,0,3.8,4.03,4.18),"concrete");let l=[[[3.15,-.1],[3.15,4.09]],[[3.15,-.1],[5.1,-.1]],[[3.15,4.09],[5.1,4.09]],[[5.1,-.1],Us],[Us,[5.1,4.09]]];for(let[c,h]of l)O(a,Ns(c,h,.15,-.2,0),"concrete"),O(a,Ns(c,h,.15,3.8,3.99),"concrete");O(a,Ns([3.15,2],Us,.15,3.8,3.99),"concrete"),O(a,Ns([5.1,-.1],[5.1,4.09],.15,3.8,3.99),"concrete")}{let a=s("dinding",{name:"Dinding ruang panel",sheet:"04, 05",desc:"Dinding bata diplester, dengan panel batu alam di muka.",dims:[["Tinggi dinding","3,82 m"],["Tebal bata","0,15 m"],["Lubang angin","3 buah 0,20 \xD7 0,20 m"]],ex:[1.6,0,0]});O(a,du(3.07,3.22,0,1.9,0,3.8,[[.5,.76,.77,1.03],[1.72,1.89,.77,1.03]]),"plaster"),O(a,me(3.07,3.22,0,3.8,2.1,3.99),"plaster"),O(a,fu(-.17,-.02,3.25,5,0,3.8,[[4.34,4.76,.69,1.11]]),"plaster"),O(a,me(3.25,3.74,0,3.8,4.03,4.18),"plaster"),O(a,fu(4.03,4.18,3.89,5,2.95,3.8,[[3.98,4.18,3.14,3.34],[4.34,4.54,3.14,3.34],[4.7,4.9,3.14,3.34]]),"plaster");for(let l of[4.08,4.44,4.8])O(a,me(l-.1,l+.1,3.23,3.25,4.08,4.12),"steelDark"),O(a,me(l-.01,l+.01,3.14,3.34,4.08,4.12),"steelDark")}{let a=s("dindingMiring",{name:"Dinding sisi miring",sheet:"04, 05",desc:"Dua dinding miring yang bertemu di sudut 90\xB0, berlapis kisi vertikal di luar.",dims:[["Panjang","2 \xD7 3,11 m"],["Sudut","90\xB0 di ujung, 135\xB0 di pangkal"],["Tebal bata","0,15 m"]],ex:[3.2,0,0]});for(let[l,c]of[[[5.19,-.01],[7.18,1.92]],[[7.18,2.06],[5.19,4]]])O(a,Ns(l,c,.15,0,3.8),"plaster"),O(a,Ns(l,c,.03,.3,3.78,-.092),"clad")}{let a=ei.dinding;O(a,me(3.05,3.9,.5,2.5,4.19,4.225),"andesit"),O(a,me(3.03,3.07,.48,2.52,4.18,4.235),"steelDark"),O(a,me(3.88,3.92,.48,2.52,4.18,4.235),"steelDark"),O(a,me(3.03,3.92,2.5,2.54,4.18,4.235),"steelDark")}{let a=s("pintu",{name:"Pintu ruang panel",sheet:"04, 05",desc:"Pintu baja satu daun.",dims:[["Bukaan","\xB1 1,05 \xD7 2,45 m"]],ex:[1.6,0,1.2]});O(a,me(3.92,3.97,.5,2.95,4.04,4.17),"steelDark"),O(a,me(4.93,4.98,.5,2.95,4.04,4.17),"steelDark"),O(a,me(3.97,4.93,2.9,2.95,4.04,4.17),"steelDark"),O(a,me(3.975,4.925,.52,2.895,4.08,4.12),"door"),O(a,me(4.02,4.05,1.45,1.68,4.12,4.16),"galv"),O(a,me(4.1,4.8,.7,1.5,4.12,4.128),"door"),O(a,me(4.1,4.8,1.75,2.7,4.12,4.128),"door")}{let a=s("lantai",{name:"Lantai & teras",sheet:"05, 06, 07",desc:"Lantai ruang panel ditinggikan 0,50 m dari muka jalan. Teras keramik setinggi 0,30 m mengelilingi sisi depan.",dims:[["Lantai","+0,50 m"],["Teras","+0,30 m, lebar 1,00 m"],["Timbunan pilihan","di bawah lantai"]],ex:[1.6,-.5,0]}),l=[[3.22,-.02],[5.12,-.02],[7.1,1.99],[5.12,4.03],[3.22,4.03]];O(a,bn(l,.46,.5),"tile"),O(a,bn(l,.38,.46),"concrete"),O(a,bn(l,-.15,.38),"soil"),O(a,bn(j_,.27,.3),"tile"),O(a,bn(j_,0,.27),"concrete"),O(a,me(3.95,4.95,.3,.4,4.2,4.5),"tile")}{let a=s("atap",{name:"Atap beton & listplang",sheet:"04, 13, 16, 17",desc:"Atap pelat beton dengan listplang keliling. Memayungi ruang panel, teras, dan sisi pintu.",dims:[["Pelat","tebal 12 cm, \xD810-10"],["Listplang BLK.5","8/70, 14-\xD812"],["Puncak","+4,20 m"],["Plafon","3,20 m di atas lantai"]],ex:[1.6,2.6,0]}),l=Ls(3.24,3.46,1.19,1.31);O(a,bn(t0,3.88,4,[l]),"concrete"),O(a,bn(YE,3.5,4.2,[t0]),"plaster"),O(a,bn([[2.7,-.55],[5.34,-.55],[8.42,2.52],[5.65,5.29],[1.95,5.29],[1.95,2.84],[2.7,2.84]],3.695,3.715,[l]),"plafond"),O(a,Ns([5.383,-.644],[8.55,2.52],.02,3.5,4.2,-.012),"clad"),O(a,Ns([8.55,2.52],[5.69,5.383],.02,3.5,4.2,-.012),"clad")}{let a=ei.dinding;O(a,os([U(2.96,3.6,4.05),U(2.96,.42,4.05),U(2.75,.36,4.05)],.04),"white"),O(a,os([U(5.45,3.6,-.12),U(5.45,.1,-.12)],.04),"white")}{let a=s("pompa",{name:"Pompa celup (2 unit)",sheet:"07, 09, 10",desc:"Dua pompa celup pada dudukan siku. Pompa dapat diangkat lewat rel pemandu tanpa menguras bak.",dims:[["Jumlah","2 unit"],["Tinggi unit","1,72 m"],["Jarak as","1,22 m"],["Angkur","jarak 25\u201329 cm"]],ex:[0,1.7,0]});for(let l of n0){let c=h=>U(1.6,h,l);O(a,mt(c(-3.22),c(-3.12),.2,.26,28),"pumpGrey"),O(a,mt(c(-3.12),c(-2.86),.29,.29,32),"pumpBlue"),O(a,mt(c(-2.86),c(-2.8),.3,.3,32),"pumpBlue"),O(a,mt(c(-2.8),c(-2.66),.18,.16,28),"pumpBlue"),O(a,mt(c(-2.66),c(-2.06),.15,.15,28),"pumpBlue"),O(a,mt(c(-2.06),c(-1.84),.13,.13,28),"pumpGrey"),O(a,mt(c(-1.84),c(-1.67),.13,.02,28),"pumpGrey");for(let h=0;h<10;h++){let u=h/10*6.283;O(a,Wt(1.6+Math.cos(u)*.155,-2.36,l+Math.sin(u)*.155,.03,.56,.012,-u),"pumpBlue")}O(a,mt(U(1.8,-2.96,l),U(1.98,-2.96,l),.115,.115,22),"pumpBlue"),O(a,di(U(1.99,-2.96,l),U(1,0,0),.18,.04),"pumpGrey"),O(a,di(U(2.04,-2.96,l),U(1,0,0),.18,.04),"pumpGrey"),O(a,go(U(2.015,-2.96,l),U(1,0,0),.15,8),"galv"),O(a,me(1.95,2.22,-3.31,-3.06,l-.07,l+.07),"pumpGrey"),O(a,me(1.86,2.3,-3.33,-3.3,l-.19,l+.19),"steel"),O(a,me(1.78,2.34,-3.39,-3.31,l-.27,l+.27),"concrete");for(let h of[-.145,.145])for(let u of[1.95,2.2])O(a,mt(U(u,-3.5,l+h),U(u,-3.27,l+h),.01,.01,8),"galv");for(let h of[-.12,.12])O(a,mt(U(1.98,-2.85,l+h),U(1.98,.42,l+h),.022,.022,10),"galv");O(a,me(1.94,2.02,.34,.38,l-.17,l+.17),"galv"),O(a,os([U(1.55,-1.7,l+.05),U(1.5,-1,l+.12),U(1.45,.3,l+.2),U(2.7,.36,l+.2)],.014,.2,8),"black"),O(a,mt(U(1.6,-1.68,l),U(1.6,.3,l),.006,.006,6),"galv")}}{let a=s("pipa",{name:"Perpipaan, katup & header",sheet:"06\u201310, 17",desc:"Pipa tegak dari tiap pompa, katup gerbang, katup balik DN200, lalu header DN350 yang menyatukan aliran ke luar bangunan.",dims:[["Pipa pompa","DN200"],["Katup balik","swing check valve DN200"],["Header","DN350, panjang \xB1 2,97 m"],["As header","+0,90 m dari muka jalan"],["Sambungan","flens berbaut"]],ex:[1.2,1.2,0]}),l=U(1,0,0),c=U(0,0,1),h=U(0,1,0);for(let u of n0){O(a,os([U(2.05,-2.96,u),U(2.455,-2.96,u),U(2.455,.9,u),U(3.36,.9,u)],.11,.26,22),"pipe");for(let d of[-2.65,.55])O(a,di(U(2.455,d,u),h,.17,.05),"pipe");O(a,di(U(2.86,.9,u),l,.17,.05),"pipe"),O(a,di(U(3.39,.9,u),l,.17,.05),"valve"),O(a,go(U(3.39,.9,u),l,.14,8),"galv"),O(a,mt(U(3.41,.9,u),U(3.65,.9,u),.12,.12,22),"valve"),O(a,di(U(3.67,.9,u),l,.17,.05),"valve"),O(a,me(3.45,3.62,.9,1.14,u-.12,u+.12),"valve"),O(a,me(3.4,3.67,1.14,1.2,u-.16,u+.16),"valve"),O(a,mt(U(3.535,1.2,u),U(3.535,1.4,u),.075,.05,18),"valve"),O(a,mt(U(3.535,1.4,u),U(3.535,1.6,u),.018,.018,10),"galv");{let d=new ue.TorusGeometry(.13,.014,10,28);d.rotateX(Math.PI/2),d.translate(3.535,1.5,u),O(a,d,"wheel"),O(a,Wt(3.535,1.5,u,.25,.014,.02),"wheel"),O(a,Wt(3.535,1.5,u,.02,.014,.25),"wheel")}O(a,mt(U(3.69,.9,u),U(4.12,.9,u),.13,.13,22),"valve"),O(a,me(3.75,4.06,.9,1.1,u-.13,u+.13),"valve"),O(a,me(3.72,4.09,1.1,1.14,u-.16,u+.16),"valve"),O(a,me(3.8,4.01,1.14,1.165,u-.1,u+.1),"valve");for(let d of[3.75,4.06])for(let m of[-.13,.13])O(a,mt(U(d,1.08,u+m),U(d,1.17,u+m),.012,.012,6),"galv");O(a,di(U(4.14,.9,u),l,.17,.05),"valve"),O(a,go(U(4.14,.9,u),l,.14,8),"galv"),O(a,mt(U(4.16,.9,u),U(4.5,.9,u),.11,.11,22),"pipe")}O(a,mt(U(4.55,.9,2.32),U(4.55,.9,-.65),.175,.175,30),"pipe"),O(a,di(U(4.55,.9,2.33),c,.255,.05),"pipe"),O(a,go(U(4.55,.9,2.33),c,.215,12),"galv"),O(a,mt(U(4.55,.9,.63),U(5.24,.9,.63),.175,.175,30),"pipe"),O(a,di(U(5.26,.9,.63),l,.255,.05),"pipe"),O(a,go(U(5.26,.9,.63),l,.215,12),"galv");for(let u of[-.3,-.65])O(a,di(U(4.55,.9,u),c,.255,.05),"pipe");O(a,go(U(4.55,.9,-.65),c,.215,12),"galv");for(let u of[.1,2.12])O(a,me(4.48,4.62,.5,.73,u-.05,u+.05),"steelDark"),O(a,me(4.4,4.7,.5,.52,u-.09,u+.09),"steelDark");for(let u of n0)O(a,me(3.87,3.95,.5,.78,u-.04,u+.04),"steelDark")}{let a=s("panel",{name:"Panel listrik & kontrol",sheet:"05",desc:"Dua lemari panel di dinding ruang panel, di atas lantai yang bebas genangan.",dims:[["Jumlah","2 lemari"],["Lebar","\xB1 0,80 m per lemari"],["Alas","+0,50 m dari muka jalan"]],ex:[1.6,0,0]});for(let l of[2.22,3.05]){O(a,me(3.24,3.5,.56,2.36,l,l+.78),"panel"),O(a,me(3.24,3.48,.5,.56,l+.02,l+.76),"steelDark"),O(a,me(3.5,3.51,.62,2.3,l+.03,l+.75),"white"),O(a,me(3.51,3.525,1.35,1.5,l+.66,l+.7),"steelDark"),O(a,me(3.51,3.516,1.95,2.15,l+.12,l+.45),"glass");for(let c=0;c<4;c++)O(a,mt(U(3.51,1.8,l+.14+c*.12),U(3.53,1.8,l+.14+c*.12),.022,.022,12),["green","wheel","yellow","green"][c]);for(let c=0;c<6;c++)O(a,me(3.51,3.514,.75+c*.04,.765+c*.04,l+.18,l+.58),"steelDark")}O(a,me(3.25,3.36,2.36,3.68,2.55,2.7),"galv")}{let a=s("tutup",{name:"Tutup ruang pompa",sheet:"20",desc:"Enam panel kisi yang bertumpu pada balok IWF 200.100.7. Bisa dibuka per panel saat pemeliharaan.",dims:[["Panel","6 buah, 1,35 \xD7 0,78 m"],["Bilah","siku 50\xD750\xD75"],["Penopang panel","kanal C 50\xD738\xD75"],["Balok","IWF 200.100.7, 3,00 m & 2,70 m"]],ex:[0,1.4,0]});e0(U(-.1,.33,1.25),U(2.9,.33,1.25)).forEach(l=>O(a,l,"gantry")),e0(U(1.4,.329,-.1),U(1.4,.329,2.6)).forEach(l=>O(a,l,"gantry"));for(let l of[.03,1.43])for(let c of[.03,.865,1.7]){let h=l+1.34,u=c+.77;for(let d of[[l,h,c,c+.04],[l,h,u-.04,u],[l,l+.04,c,u],[h-.04,h,c,u]])O(a,me(d[0],d[1],.44,.475,d[2],d[3]),"steelDark");for(let d=l+.08;d<h-.05;d+=.08)l>1&&c>.8&&Math.abs(d-2.455)<.13||O(a,me(d,d+.03,.435,.47,c+.04,u-.04),"steel");for(let d of[.35,.65])O(a,me(l,h,.4,.437,c+(u-c)*d-.02,c+(u-c)*d+.02),"steelDark")}}{let a=s("pagar",{name:"Pagar pengaman",sheet:"04",desc:"Pagar kawat pada bibir ruang pompa agar warga tidak dapat masuk.",dims:[["Tinggi","1,20 m"],["Rangka","pipa baja, isi kawat harmonika"]],ex:[0,2.6,0]}),l=[[2.98,-.12],[-.12,-.12],[-.12,2.62],[2.98,2.62]];for(let c=0;c<3;c++){let h=l[c],u=l[c+1],d=2;for(let m=0;m<=d;m++){let f=h[0]+(u[0]-h[0])*m/d,_=h[1]+(u[1]-h[1])*m/d;O(a,me(f-.025,f+.025,.5,1.7,_-.025,_+.025),"galv")}for(let m of[.62,1.68])O(a,mt(U(h[0],m,h[1]),U(u[0],m,u[1]),.02,.02,10),"galv");O(a,Ns(h,u,.004,.63,1.67),"mesh")}}{let a=s("gantry",{name:"Penyangga WF 200.100.7",sheet:"06\u201310",desc:"Dua portal baja bersilang di atas ruang pompa untuk mengangkat pompa saat servis.",dims:[["Profil","WF 200.100.7"],["Portal memanjang","lebar 4,10 m, puncak +4,70 m"],["Portal melintang","lebar 3,80 m, puncak +4,40 m"],["Tumpuan","kolom K.3 & fondasi T4"]],ex:[0,3.6,0]}),l=[1,0,0],c=[0,0,1];[[U(-.55,.14,1.25),U(-.55,4.6,1.25),l],[U(3.35,.14,1.25),U(3.35,4.6,1.25),l],[U(-.65,4.6,1.25),U(3.45,4.6,1.25),0],[U(1.6,.14,-.56),U(1.6,4.3,-.56),c],[U(1.6,.14,3.03),U(1.6,4.3,3.03),c],[U(1.6,4.3,-.66),U(1.6,4.3,3.13),0]].forEach(([h,u,d])=>e0(h,u,d).forEach(m=>O(a,m,"gantry")));for(let[h,u]of[[-.55,1.25],[1.6,-.56],[1.6,3.03],[3.35,1.25]]){O(a,me(h-.125,h+.125,-1.2,.14,u-.1,u+.1),"concrete"),O(a,me(h-.15,h+.15,.14,.16,u-.13,u+.13),"steelDark");for(let d of[-.11,.11])for(let m of[-.09,.09])O(a,mt(U(h+d,.14,u+m),U(h+d,.2,u+m),.011,.011,6),"galv")}}{let a=s("tulangan",{name:"Tulangan beton",sheet:"11\u201318",desc:"Pembesian utama: dinding ruang pompa, kolom, balok, fondasi telapak, dan pelat atap.",dims:[["Dinding & lantai bak","\xD812-15 dua lapis"],["Kolom K.2","8-\xD816, sengkang \xD810-10"],["Kolom K.1","4-\xD816, sengkang \xD810-10"],["Atap","\xD810-10 dua lapis"]],ex:[0,0,0],rebar:!0}),l=(_,p,g,v="rebar")=>O(a,mt(_,p,g/2,g/2,5),v,!1),c=-3.6,h=.45;for(let _ of[-.2,-.05,2.85,3]){for(let p=-.2;p<=2.71;p+=.15)l(U(_,c,p),U(_,h,p),.012);for(let p=c;p<=h;p+=.15)l(U(_,p,-.2),U(_,p,2.7),.012)}for(let _ of[-.2,-.05,2.55,2.7]){for(let p=-.2;p<=3.01;p+=.15)l(U(p,c,_),U(p,h,_),.012);for(let p=c+.02;p<=h;p+=.15)l(U(-.2,p,_),U(3,p,_),.012)}for(let _ of[-3.6,-3.43]){for(let p=0;p<=2.81;p+=.15)l(U(p,_,0),U(p,_,2.5),.012);for(let p=0;p<=2.5;p+=.15)l(U(0,_,p),U(2.8,_,p),.012)}let u=(_,p,g,v,b,S,A=0)=>{let T=[];for(let D of[-1,0,1])for(let C of[-1,0,1])!D&&!C||!v&&(!D||!C)||T.push([D*g,C*g]);let M=([D,C])=>[_+D*Math.cos(A)-C*Math.sin(A),p+D*Math.sin(A)+C*Math.cos(A)];T.map(M).forEach(([D,C])=>l(U(D,b,C),U(D,S,C),.016,"rebar2"));let w=[[-g,-g],[g,-g],[g,g],[-g,g]].map(M);for(let D=b+.05;D<S;D+=.1)for(let C=0;C<4;C++)l(U(w[C][0],D,w[C][1]),U(w[(C+1)%4][0],D,w[(C+1)%4][1]),.01,"rebar2")};for(let _ of[-.125,2.925])for(let p of[-.125,2.625])u(_,p,.09,!0,-3.9,.45);for(let[_,p]of pu)u(_,p,.065,!1,-1.45,3.95);u(Us[0],Us[1],.065,!1,-1.45,3.95,Math.PI/4);let d=(_,p,g,v,b)=>{for(let S=-g/2+.05;S<=g/2-.04;S+=.1)l(U(_+S,b,p-v/2+.05),U(_+S,b,p+v/2-.05),.016);for(let S=-v/2+.05;S<=v/2-.04;S+=.1)l(U(_-g/2+.05,b+.016,p+S),U(_+g/2-.05,b+.016,p+S),.016)};for(let _ of[-.125,2.925])for(let p of[-.125,2.625])d(_,p,.7,.7,-3.88);for(let[_,p]of[pu[1],pu[3],pu[4]])d(_,p,.8,.8,-1.43);let m=t0,f=(_,p)=>{let g=1-_,v=[];for(let b=0;b<m.length;b++){let S=m[b],A=m[(b+1)%m.length];S[_]<=p!=A[_]<=p&&v.push(S[g]+(A[g]-S[g])*(p-S[_])/(A[_]-S[_]))}return v.sort((b,S)=>b-S)};for(let _ of[3.91,3.97]){for(let p=1.98;p<8.4;p+=.1){let g=f(0,p);for(let v=0;v+1<g.length;v+=2)l(U(p,_,g[v]+.04),U(p,_,g[v+1]-.04),.01)}for(let p=-.52;p<5.28;p+=.1){let g=f(1,p);for(let v=0;v+1<g.length;v+=2)l(U(g[v]+.04,_+.01,p),U(g[v+1]-.04,_+.01,p),.01)}}}{let a=as("tanah",Lt,{name:"Tanah dasar",new:!0,desc:"Tanah di sekitar bangunan, ditampilkan pada mode potongan.",dims:[],studio:!0}),l=[[-3.9,-1.7],[9.2,-1.7],[9.2,6.1],[-3.9,6.1]],c=Ls(-.25,3.05,-.25,2.75);O(a,bn(l,-1.25,-.002,[[[-2.8,-.45],[-1.35,-.45],[-1.35,-.03],[-.25,-.03],[-.25,-.25],[3.05,-.25],[3.05,2.75],[.97,2.75],[.97,3.25],[1.46,3.25],[1.46,4.7],[-.49,4.7],[-.49,3.25],[-.03,3.25],[-.03,2.75],[-.25,2.75],[-.25,2.52],[-1.35,2.52],[-1.35,2.95],[-2.8,2.95]]]),"soil"),O(a,bn(l,-3.65,-1.25,[c]),"soil"),O(a,bn(l,-4.6,-3.65),"soil")}{let a=as("airLokal",Lt,{water:!0,new:!0}),l=-.42;O(a,me(-2.5,-1.7,l-.004,l,-.15,2.65),"water"),O(a,me(-1.7,-.12,l-.004,l,.17,.77),"water"),O(a,me(-1.7,-.12,l-.004,l,1.72,2.32),"water"),O(a,me(-.19,1.16,l-.004,l,3.6,4.4),"water"),O(a,me(.17,.77,l-.004,l,2.62,3.6),"water");let c=(h,u,d,m,f,_)=>{let p=[];for(let g=0;g<=10;g++){let v=g/10,b=l-1.46*v*v,S=.12+.42*v;p.push([U(h+f*S,b,u+_*S),U(d+f*S,b,m+_*S)])}O(a,ft(p),"water")};c(-.12,.2,-.12,.74,1,0),c(-.12,1.75,-.12,2.29,1,0),c(.2,2.62,.74,2.62,0,-1)}{let a=as("airBak",Lt,{water:!0,new:!0});O(a,me(0,2.8,-3.38,-3.375,0,2.5),"water")}for(let a of Lt.children)za(a);Lt.getObjectByName("airBak").position.y=1.55;let e=(a,l,c,h,u,d,m)=>{let f=document.createElement("canvas");f.width=h,f.height=h*l/a;let _=f.getContext("2d");u&&(_.fillStyle=u,_.fillRect(0,0,f.width,f.height)),_.fillStyle=d,_.textAlign="center",_.textBaseline="middle",c.forEach((g,v)=>{_.font=`600 ${m*(v?.82:1)}px "Barlow Condensed",sans-serif`,_.fillText(g,f.width/2,f.height*(v?.72:.3))});let p=new ue.CanvasTexture(f);return p.colorSpace=ue.SRGBColorSpace,p.anisotropy=8,new ue.Mesh(new ue.PlaneGeometry(a,l),new ue.MeshStandardMaterial({map:p,transparent:!u,roughness:.8}))},t=Lt.getObjectByName("atap"),n=Lt.getObjectByName("dinding"),i=e(3.7,.62,["RUMAH POMPA JALAN CIBADUYUT","KABUPATEN BANDUNG"],1400,null,"#173a30",88);i.position.set(3.75,3.85,5.39),t.add(i);let r=e(2.5,.5,["RUMAH POMPA JALAN CIBADUYUT","KABUPATEN BANDUNG"],1200,null,"#173a30",76);r.rotation.y=-Math.PI/2,r.position.set(1.849,3.85,4.06),t.add(r);let o=e(.72,.3,["PEMERINTAH KABUPATEN BANDUNG","DINAS PEKERJAAN UMUM DAN TATA RUANG"],900,null,"#173a30",46);o.position.set(3.4,2.95,4.187),n.add(o);for(let a of[i,r,o])a.userData={text:!0};return Lt.children.forEach(a=>a.children.forEach(l=>l.userData.comp??=a.name)),Lt}var hs=Dy(ey());var ty=[[[80,25.8],[80,42.3],[123.3,42.3],[123.3,25.8]],[[14.3,13],[8.1,31.6],[28.9,38.5],[35.1,20]],[[-44.7,4.5],[-44.3,13.5],[-40.8,13.3],[-41.2,4.3]],[[-44.3,13.5],[-44.5,7.7],[-54.4,8.1],[-54.2,13.9]],[[-30.7,25.5],[-36.8,21.2],[-39.8,25.4],[-33.8,29.7]],[[31.6,8.6],[32.3,12.9],[47.8,10.5],[47.1,6.2]],[[63.6,4.1],[70,5],[68.6,14.3],[62.3,13.4]],[[81.6,5.6],[81.3,16.5],[88.9,16.7],[89.2,5.8]],[[91.2,3.6],[91.1,7.3],[100.1,7.5],[100.2,3.8]],[[94.6,8.1],[94.5,13.5],[99.4,13.6],[99.6,8.3]],[[118.6,1.2],[118.5,6.8],[127.5,6.9],[127.6,1.4]],[[117.6,1.4],[117.5,6.4],[108.1,6.2],[108.3,1.1]],[[135.8,.2],[135.7,7.5],[141,7.5],[141.2,.3]],[[141.2,.3],[141,7.7],[146.8,7.9],[146.9,.4]],[[147.6,2.2],[147.5,7.5],[153.4,7.6],[153.5,2.4]],[[162.3,1.9],[162.2,7.8],[153.4,7.6],[153.5,1.8]],[[153.5,1.8],[153.6,-1.6],[160.3,-1.4],[160.3,1.9]],[[178,-3],[177.7,6.9],[183.1,6.9],[183.2,-2.9]],[[171.1,-2.5],[171.1,.6],[177.9,.8],[177.9,-2.4]],[[196.9,-3],[196.7,5.8],[183.1,5.4],[183.2,-3.2]],[[206.6,-2.3],[206.4,5.4],[217.4,5.7],[217.5,-2]],[[219.2,-5.7],[219.3,.7],[231,.4],[230.8,-5.9]],[[241,-4.7],[241.2,2.4],[251.1,2.2],[250.9,-4.9]],[[252.6,-4.1],[252.8,2],[258.9,1.9],[258.7,-4.3]],[[258.7,-4.3],[258.9,1.9],[263.2,1.9],[263,-4.4]],[[276.2,-8.6],[287.6,-8.3],[287.5,-.3],[276,-.5]],[[295.3,-2.6],[288.8,-2.7],[289,-10.6],[295.4,-10.4]],[[296.8,-11.1],[303.3,-10.9],[303.1,-2.6],[296.5,-2.7]],[[309.3,-12.4],[323.6,-12],[323.4,-2.5],[309.1,-2.8]],[[330,-13.5],[324.5,-13.6],[324.2,-3.4],[329.8,-3.3]],[[335.7,-3.5],[329.8,-3.6],[330,-12.9],[336,-12.8]],[[357.2,-6.1],[350,-6.3],[350.2,-14.4],[357.3,-14.2]],[[342.2,-14.6],[349.5,-14.4],[349.4,-6.5],[342,-6.7]],[[368.5,-12.5],[360.7,-12.7],[360.5,-6.1],[368.3,-5.9]],[[380.4,-16.8],[389.9,-16.5],[389.7,-9.8],[380.2,-10]],[[380.1,-9.2],[390.3,-9],[390.1,-3.8],[380,-4.1]],[[380,-3.3],[389.5,-3],[389.4,1.9],[379.8,1.7]],[[379.9,2.8],[388.3,3],[388.2,8.4],[379.8,8.2]],[[56.4,-95.1],[46.7,-96.8],[44.6,-84.7],[54.3,-83]],[[68.8,-94.1],[57.9,-96.1],[56.6,-88.9],[67.5,-87]],[[100.3,-101.2],[92.5,-102.6],[89.9,-87.7],[97.6,-86.4]],[[89.7,-101.4],[85.5,-102.2],[82.9,-87.5],[87.2,-86.9]],[[79.1,-101.9],[85.3,-100.8],[82.9,-87.5],[76.7,-88.6]],[[73.3,-90.8],[68.4,-91.6],[69.5,-97.2],[74.2,-96.4]],[[74.8,-96.1],[77.7,-95.6],[76.7,-89.9],[73.9,-90.4]],[[112.6,-94.7],[116.3,-94],[115.3,-88.9],[111.6,-89.5]],[[112.8,-98],[108.8,-98.7],[107.1,-89.1],[111.1,-88.4]],[[108.4,-99.6],[101.5,-100.8],[100.1,-92.8],[107,-91.5]],[[174.9,-100.8],[166.7,-102.2],[164.7,-91.2],[173,-89.7]],[[166,-102.5],[151.4,-105.1],[149.2,-92.7],[163.9,-90.2]],[[210.6,-107.5],[189,-111.3],[187.1,-101],[208.8,-97.2]],[[244.4,-125.5],[227.7,-128.4],[221.9,-95],[238.5,-92]],[[210.6,-107.5],[223.6,-105.3],[221.9,-95],[208.8,-97.2]],[[53.5,-118.1],[41.9,-122.2],[38.1,-111.4],[49.7,-107.3]],[[43.7,-106.3],[34.9,-107.4],[34.1,-100.9],[43,-99.8]],[[45.8,-98],[44.6,-90.6],[34.6,-92.3],[35.8,-99.6]],[[39.5,-168],[23.2,-169.5],[22.4,-160.5],[38.6,-159]],[[28.7,-150.6],[23.1,-152.2],[18.9,-137],[24.6,-135.5]],[[19.7,-127.8],[12.6,-130.8],[7.2,-117.9],[14.2,-115]],[[.2,-75.9],[-10.4,-77],[-9.7,-82.9],[.9,-81.6]],[[6,-109.9],[-1.8,-110.8],[-2.8,-102.9],[5,-101.9]],[[6,-91.6],[-2.1,-92.5],[-2.6,-88.4],[5.4,-87.5]],[[8.9,-98.3],[-.1,-99.3],[-.7,-93],[8.2,-91.9]],[[-6.9,-120.9],[7.5,-119.2],[6.6,-111.4],[-7.8,-113.1]],[[7,-109.5],[12.6,-108.8],[11.5,-99.5],[5.9,-100.2]],[[14.7,-112],[9.3,-112.6],[8.8,-109.2],[14.3,-108.6]],[[3.8,-83.4],[-3.1,-84.2],[-2.6,-88.4],[4.3,-87.6]],[[39.1,-84.2],[44.1,-83.6],[44.9,-90],[39.8,-90.6]],[[59.5,14.1],[70,15.3],[68.8,25.7],[58.3,24.4]],[[75.3,-52.7],[75.1,-61],[62.6,-60.6],[62.9,-52.3]],[[-24.1,13.8],[-31,10.3],[-27.7,4.1],[-21,7.5]],[[40,11.7],[35.5,30.7],[44.5,32.9],[49.1,13.9]],[[37.6,33.4],[33.8,43.4],[52.2,50.4],[55.9,40.5]],[[52.2,50.4],[57.4,36.5],[71.3,41.7],[66.1,55.6]],[[66.1,55.6],[70.6,43.5],[103.5,56],[98.9,68.2]],[[5.8,.6],[4.6,3.6],[9.2,5.4],[10.4,2.3]],[[-44.8,34.4],[-46.3,37.8],[-40.6,40.3],[-39.1,37]],[[-39.1,37],[-37.6,33.9],[-41.7,32],[-43.2,35.1]],[[-18.6,43.9],[-21.9,50],[-17.2,52.5],[-13.9,46.4]],[[-14.5,47.5],[-18,54.1],[-10,58.4],[-6.4,51.8]],[[302.9,-19.8],[303.1,-15.7],[307.5,-15.9],[307.4,-20]],[[-11,42.9],[-5.4,46.9],[-2.6,51.8],[7.6,67.6]],[[29,-9.3],[29.1,-1.6],[28.8,.7],[61.9,-4.4]],[[395.8,-21.6],[389.5,-24.8],[364.8,-23.5],[307.6,-19.6]],[[395.9,-21.8],[389.5,-24.9],[364.8,-23.7],[307.6,-19.7]]];var Un=new ue.Group;Un.name="Kawasan";var mu=[],gu=[],St=s=>mo([[-70,4.95],[30,4.9],[60,4.57],[87,4.41],[136,4.29],[164,4.14],[237,4.08],[268,3.85],[390,3.8],[440,3.5]],s),wt=s=>-9.3-.068*s,xt=s=>-39.4-.077*s,So=s=>mo([[-2,3.6],[1,2.7],[6,2.3],[11,2.05],[17,1.8],[60,1.85],[137,2],[201,1.94],[291,1.73],[365,1.8],[390,1.4]],s),r0=s=>mo([[-1.6,-9.75],[.8,-5.5],[3.2,-.8],[10.6,.5],[14,.6],[17,-.8],[27,-2],[44,-2.1],[62,-4],[87,-4.6],[137,-7.5],[169,-8.1],[201,-10.5],[237,-13.1],[268,-15],[291,-16.8],[322,-18.8],[365,-22],[397,-23]],s),gf=[[6.2,-3.1],[20,-4.4],[44,-5.6],[62,-6.7],[87,-7.7],[137,-10.5],[165,-10.6],[172,-9.95],[201,-12.2],[237,-14.8],[268,-16.7],[291,-18.5],[322,-20.6],[330,-21],[365,-23.6],[380,-24.2],[390,-24.8],[396.6,-25.2]],Os=s=>mo(gf,s),KE=s=>mo([[6,.6],[169,-.22],[396,-1.5]],s),zi=s=>mo([[6,1.95],[17,1.8],[60,1.82],[137,1.85],[165,1.3],[172,1.15],[365,1.1],[380,.7],[397,.2]],s),ay=1.5,ly=.2,_o=ay/2+ly,yo=s=>-1.5-(s+9.8)*.2437,vo=s=>-8.2-(s+9.8)*.2437,Wa=[[11.6,-52.2],[9,-51.4],[7.35,-47.5],[4.42,-37.9],[-2.38,-9.9],[-1.95,-7.4],[-.95-.02,-3.86]],$E=[-.56,-.59,-.63,-.71,-.95,-.97,-1],ny=[[33.2,-140],[32.2,-80],[32,-62],[33,-55],[31.7,-47.4],[31.2,-42.2]],iy=[[31.6,-57.2],[22.5,-55.6],[21.8,-52],[11.6,-52.2]],pf=[[4.9,1.5,.8],[9,2.05,.8],[12.4,2.4,.9],[14.6,5.6,1.2],[17.2,4.9,1.6],[25,2.6,2],[30.1,1.6,2],[44,-.45,2],[60.6,-2.4,2],[62.4,.6,.6],[60,7,.6],[54,30,.6],[50,46,.6],[47,75,.6]],JE=[-.9,-1,-1.1,-1.9,-1.95,-2.4,-2.45,-2.83,-3.35,-3,-3,-3,-3.1,-3.2],mf=[[395.4,-150,399.6],[394.9,-90,399.2],[393.6,-72,400],[397.2,-37.6,406.1],[397.9,-34,407.4],[397,-29.5,407.4],[395.8,-22,402],[394.4,-18,400.6],[393.9,-13,398.6],[393.9,-4.6,398.1],[395.6,-.8,398.6],[396.5,9.7,399.7],[397.5,25.4,400.4],[400.5,44.2,403],[402,95,405.5]],fr=(s,e)=>{let t=typeof e=="function"?e:()=>e,n=Mi(s,r=>-t(r)/2),i=Mi(s,r=>t(r)/2);return n.concat(i.reverse())},sy=s=>[[...s,s[0]]],qa=(s,e)=>{let t=ni(s,0,e);return[t.x,t.z]};function Xa(s,e,t,n,i,r,o,a,l,c){let h=e.length,u=v=>t(v)/2+r,d=v=>t(v)/2,m=Mi(e,v=>-u(v)),f=Mi(e,v=>-d(v)),_=Mi(e,v=>d(v)),p=Mi(e,v=>u(v)),g=[];for(let v=0;v<h;v++){let b=n(v),S=i(v);g.push([U(m[v][0],S,m[v][1]),U(m[v][0],b-r,m[v][1]),U(p[v][0],b-r,p[v][1]),U(p[v][0],S,p[v][1]),U(_[v][0],S,_[v][1]),U(_[v][0],b,_[v][1]),U(f[v][0],b,f[v][1]),U(f[v][0],S,f[v][1])])}if(O(s,ft(g,!0,!0),o),a){let v=Vn(e.map((S,A)=>[S[0],S[1],t(A),n(A)+l]),2),b=Rm(v,S=>v[S][2],S=>v[S][3],2.4);o0.push([b,a,s]),c&&gu.push({P:v.map(S=>[S[0],S[3]+.02,S[1]]),w:Math.min(1.1,t(0)*.8),c:s,kind:c})}}var o0=[];function cy(){cu(11);let s=(u,d={})=>as(u,Un,d);{let u=s("salUnderpass",{name:"Saluran terbuka underpass",new:!0,only:"terbuka",sheet:"01, 02, 03 (alur); 19 (tipe)",desc:"Saluran terbuka di sisi timur underpass, menggantikan pipa tertanam. Menghubungkan drainase di utara tol ke Inlet-A di selatan.",dims:[["Bersih (usulan)","1,20 \xD7 0,80 m"],["Panjang","\xB1 52 m"],["Kemiringan","0,0084 (sesuai gambar)"],["Pengaman","pagar pipa & kansteen bergaris"]]});Xa(u,Wa,()=>1.2,p=>$E[p],()=>.06,.18,"concreteNew","water",.5,"masuk");let d=Mi(Wa,.72).slice(0,6),m=Vn(d,2);for(let p=0;p<m.length-1;p++){let g=m[p],v=m[p+1];O(u,mt(U(g[0],.06,g[1]),U(g[0],1.05,g[1]),.03,.03,8),"yellow");for(let b of[.55,1.03])O(u,mt(U(g[0],b,g[1]),U(v[0],b,v[1]),.024,.024,8),"yellow")}let f=Mi(Wa,.94).slice(0,6),_=Mi(Wa,.78).slice(0,6);O(u,ft(f.map((p,g)=>[U(p[0],0,p[1]),U(p[0],.25,p[1]),U(_[g][0],.25,_[g][1]),U(_[g][0],0,_[g][1])]),!0,!0),"hazard")}{let u=s("salTol",{name:"Saluran buang terbuka tepi tol",new:!0,only:"terbuka",sheet:"01, 02 (alur)",desc:"Saluran terbuka di bahu bawah tol. Air dari rumah pompa mengalir dengan gravitasi sampai Kali Cangkuang.",dims:[["Bersih (usulan)","1,50 \xD7 \u2265 1,20 m"],["Panjang","\xB1 392 m"],["Dasar hulu","el. \xB1 685,00"],["Dasar hilir","el. \xB1 682,90"],["Kemiringan","\xB1 0,0050\u20130,0056"],["Dinding","beton 0,20 m"]]}),d=Vn(gf,14);Xa(u,d,()=>ay,p=>KE(d[p][0]),p=>zi(d[p][0]),ly,"concreteNew","water",.62,"buang");let m=6.2,f=-3.1,_=1.15;O(u,me(m-1.9,m-1.7,.3,2.35,f-_,f+_),"concreteNew"),O(u,me(m-1.7,m,.3,2.35,f-_,f-_+.2),"concreteNew"),O(u,me(m-1.7,m,.3,2.35,f+_-.2,f+_),"concreteNew"),O(u,me(m-1.9,m,.1,.6,f-_,f+_),"concreteNew"),O(u,me(m-1.7,m,1.2,1.21,f-_+.2,f+_-.2),"water");for(let p of[100,190,285,350]){let g=Os(p);O(u,Wt(p,zi(p)+.06,g,1.6,.12,2.3),"concreteNew");for(let v of[-.75,.75])O(u,me(p+v-.02,p+v+.02,zi(p)+.9,zi(p)+.95,g-1.1,g+1.1),"yellow"),[-1.1,0,1.1].forEach(b=>O(u,me(p+v-.02,p+v+.02,zi(p)+.1,zi(p)+.95,g+b-.02,g+b+.02),"yellow"))}O(u,ft([[U(396.4,-1.7,-26.2),U(396.4,-1.5,-24.2)],[U(398.6,-2.6,-26.6),U(398.6,-2.6,-24)]]),"stone"),O(u,ft([0,1,2,3,4,5,6].map(p=>{let g=p/6;return[U(396.5+g*1.5,-.88-1*g*g,-25.95),U(396.5+g*1.5,-.88-1*g*g,-24.45)]})),"water")}{let u=s("pipaKeluar",{name:"Pipa keluar header",new:!0,sheet:"03, 05, 09",desc:"Pipa DN350 dari header ruang panel menembus dinding penahan menuju saluran buang.",dims:[["Diameter","DN350"],["As pipa","+0,90 m"]]}),d=ni(4.55,.9,-.65),m=ni(4.55,.9,-1.35);O(u,os([d,m,U(5.15,.95,-1),U(5,.98,-3.1),U(4.6,1,-3.1)].slice(0,4),.175,.45,26),"pipe"),O(u,di(m.clone().lerp(d,.95),m.clone().sub(d),.255,.05),"pipe")}{let u=s("penghubung",{name:"Saluran penghubung & pintu air",new:!0,only:"terbuka",sheet:"usulan",desc:"Menghubungkan saluran lama di tepi tol ke ruang pompa. Saat saluran lama meluap akibat penyempitan, airnya ikut ditarik pompa.",dims:[["Bersih (usulan)","0,60 \xD7 0,80 m"],["Pintu","sorong baja, putar tangan"]]}),d=qa(2.2,-.27),m=[d,[3.45,.35],[4.95,1.5]].map(g=>[...g]);Xa(u,m,()=>.6,g=>[-1,-.96,-.9][g],()=>.05,.15,"concreteNew","water",.45,null);let f=[3.35,.28],_=Math.atan2(-(1.5-.35),1.5);O(u,Wt(f[0],.55,f[1],.06,1.1,.08,_+Math.PI/2).translate(0,0,-.38),"steelDark"),O(u,Wt(f[0],.55,f[1],.06,1.1,.08,_).translate(.1,0,.4),"steelDark"),O(u,Wt(f[0]+.05,1.1,f[1],.08,.08,.95,_),"steelDark"),O(u,Wt(f[0]+.05,.1,f[1],.03,.75,.62,_),"steel"),O(u,mt(U(f[0]+.05,.4,f[1]),U(f[0]+.05,1.35,f[1]),.02,.02,8),"galv");let p=new ue.TorusGeometry(.17,.018,8,24);p.rotateX(Math.PI/2),p.translate(f[0]+.05,1.35,f[1]),O(u,p,"wheel")}{let u=s("pipa2022",{name:"Pipa pembuang HDPE (gambar 2022)",new:!0,only:"pipa",sheet:"01, 03",desc:"Pilihan pada gambar 2022: pipa HDPE tertanam sepanjang tepi tol sampai Kali Cangkuang.",dims:[["Diameter","35 cm"],["Panjang","\xB1 400 m"],["Kedalaman galian","\xB1 80 cm"]]}),d=Vn([[5,-3.1],[6.5,-4.4],[44,-7.4],[137,-13.4],[201,-17.5],[291,-23.5],[365,-28],[388,-29.5],[398,-27.2]],20).map(m=>U(m[0],Math.min(So(m[0]),2)-.85-(m[0]>389?1.2:0),m[1]));O(u,os(d,.175,3,14),"hdpe"),O(u,os(d,.19,3,14),"pipe");for(let m of[-.32,.32])O(u,os([U(4.4+m,-.45,-37.9),U(-2.4+m,-.68,-9.9),U(-.95+m,-.72,-4.2)],.15,1,14),"hdpe")}{let u=s("gt2",{name:"Groundtank 2 (utara tol)",new:!0,sheet:"01, 02",desc:"Groundtank kedua di sisi utara tol, dekat jalan di bawah lintasan kereta cepat. Pada gambar hanya disebut ukurannya.",dims:[["Ukuran","2 \xD7 2 \xD7 2 m (P\xD7L\xD7T)"],["Koordinat","X 786594,173 \xB7 Y 9229652,632"]]}),d=11.6,m=-49.6;for(let f of[[-1.2,-1,-1.2,1.2],[1,1.2,-1.2,1.2],[-1,1,-1.2,-1],[-1,1,1,1.2]])O(u,me(d+f[0],d+f[1],-2.2,.35,m+f[2],m+f[3]),"concreteNew");O(u,me(d-1,d+1,-2.2,-2,m-1,m+1),"concreteNew");for(let f=0;f<26;f++)O(u,me(d-1+f*.078,d-.965+f*.078,.3,.34,m-1,m+1),"steel");for(let f of[-1.1,1.1])for(let _ of[-1.1,1.1])O(u,me(d+f-.03,d+f+.03,.35,1.5,m+_-.03,m+_+.03),"galv");for(let f of[.9,1.47])for(let _ of[-1.1,1.1])O(u,me(d-1.1,d+1.1,f-.02,f+.02,m+_-.02,m+_+.02),"galv"),O(u,me(d+_-.02,d+_+.02,f-.02,f+.02,m-1.1,m+1.1),"galv")}{let u=s("drainUtara",{name:"Drainase utara tol",sheet:"01, 02",desc:"Saluran lama dari permukiman utara. Sebagian mengalir ke gorong-gorong, sebagian ke arah underpass.",dims:[["Lebar","\xB1 0,80 m"],["Dasar","el. \xB1 683,2\u2013683,9"]]});Xa(u,ny,()=>1,d=>[-.7,-.8,-1,-1.1,-1.15,-1.3][d],()=>.04,.15,"concrete","water",.35,"lama"),Xa(u,iy,()=>.8,d=>[-.72,-.68,-.62,-.56][d],()=>.04,.15,"concrete","water",.35,"masuk")}{let u=s("gorong",{name:"Gorong-gorong buis \xD81 m",sheet:"01, 02",desc:"Gorong-gorong buis beton di bawah jalan tol, menghubungkan drainase utara dengan saluran tepi tol di selatan.",dims:[["Diameter","1,00 m"],["Panjang","\xB1 40 m"]]}),d=U(31.2,-.95,-42.2),m=U(29.7,-1.7,.6);O(u,mt(d,m,.6,.6,28),"concrete"),O(u,mt(d.clone().add(U(0,0,-.03)),m.clone().add(U(0,0,.03)),.5,.5,28),"black");for(let f of[d])O(u,Wt(f.x,-.2,f.z+.15,2.4,2.4,.25),"concrete")}{let u=s("salLama",{name:"Saluran lama tepi tol",sheet:"01, 02",desc:"Saluran lama selebar 2 m di selatan tol. Menyempit menjadi 0,6 m saat masuk permukiman; di titik ini air sering tertahan.",dims:[["Lebar","2,00 m, menyempit ke 0,60 m"],["Dasar","el. \xB1 683,5 turun ke 681,0"]]});Xa(u,pf,d=>pf[d][2],d=>JE[d],d=>d>8?.05:.12,.18,"stone","water",.75,"lama")}{let u=s("cangkuang",{name:"Kali Cangkuang",sheet:"01, 02",desc:"Sungai penerima di ujung timur. Air dari rumah pompa dilepas di sini.",dims:[["Dasar","el. \xB1 681,2\u2013682,3"],["Tebing","el. \xB1 683,3\u2013684,5"]]}),d=Vn(mf,4);O(u,ft(d.map(([f,_,p])=>{let g=Math.min(1.1,(p-f)*.25);return[U(f-.5,.02,_),U(f,.02,_),U(f+g*.5,-1.1,_),U(f+g,-2.8,_),U(p-g,-2.8,_),U(p-g*.5,-1.1,_),U(p,.02,_),U(p+.5,.02,_)]})),"stone");let m=Vn(mf.map(([f,_,p])=>[(f+p)/2,_,p-f-1]),3);o0.push([Rm(m,f=>m[f][2],()=>-1.9,5),"river",u]),gu.push({P:m.map(f=>[f[0],-1.86,f[1]]),w:2.2,c:u,kind:"sungai"})}for(let[u,d,m]of o0){let f=new ue.Mesh(u,vt[d]);f.renderOrder=5,f.userData.comp=m.name,f.userData.mk=d,m.add(f)}let e=-9.8,t=-37.7;{let u=s("tol",{name:"Jalan Tol Purbaleunyi",sheet:"01, 02",desc:"Tol di atas timbunan sekitar 5 m dari jalan lokal. Tidak ada galian pada badan jalan tol dalam usulan ini.",dims:[["Muka jalan","el. \xB1 689,3 di underpass, 688,2 di Cangkuang"],["Lebar badan","\xB1 30\u201338 m"]]}),d=[],m=[-70,-55,-40,-25,-15],f=(w,D)=>[U(w,St(w),wt(w)),U(D,St(D),xt(D))],_=vo(wt(-8)),p=vo(xt(-2)),g=m.map(w=>[w,w]).concat([[_,p]]),v=[[yo(wt(-1.5)),yo(xt(5.5))],...[8,20,32,44,62,87,110,137,165,185,201,220,237,268,291,322,345,365,380,396].map(w=>[w,w])],b=[[408.5,408.5],[425,425],[440,440]],S=w=>ft(Vn(w,14).map(([D,C])=>{let B=[];for(let F=0;F<=4;F++){let k=It(D,C,F/4),X=It(wt(D),xt(C),F/4);B.push(U(k,St(k),X))}return B}));O(u,S(g),"asphaltTol"),O(u,S(v),"asphaltTol"),O(u,S(b),"asphaltTol");let A=[[_,p],v[0]];O(u,ft(A.map(([w,D])=>[U(w,St(w),wt(w)),U(D,St(D),xt(D)),U(D,St(D)-1.05,xt(D)),U(w,St(w)-1.05,wt(w))]),!0),"concrete"),O(u,S(A).translate(0,.012,0),"asphaltTol"),O(u,ft([[396,-2],[408.5,-2]].map(([w])=>[U(w,St(w),wt(w)),U(w,St(w),xt(w)),U(w,St(w)-1.1,xt(w)),U(w,St(w)-1.1,wt(w))]),!0),"concrete"),O(u,S([[396,396],[408.5,408.5]]).translate(0,.012,0),"asphaltTol");for(let w of[395.9,408.6])O(u,ft([wt(w)+.2,xt(w)-.2].map(D=>[U(w-.4,-2.8,D),U(w+.4,-2.8,D),U(w+.4,St(w)-1.05,D),U(w-.4,St(w)-1.05,D)]),!0,!0),"concrete");let T=(w,D,C,B="mark",F=-70,k=440)=>{for(let X=F;X<k;X+=C?12:14){let $=Math.min(k,X+(C?5:14)),te=w,J=oe=>U(oe,St(oe)+.035,It(wt(oe),xt(oe),te)),le=J(X),ne=J($);O(u,ft([[le.clone().add(U(0,0,-D)),le.clone().add(U(0,0,D))],[ne.clone().add(U(0,0,-D)),ne.clone().add(U(0,0,D))]]),B)}};T(.08,.08),T(.445,.08),T(.555,.08),T(.92,.08),T(.2,.07,1),T(.32,.07,1),T(.68,.07,1),T(.8,.07,1),((w,D,C,B)=>{let F=[];for(let k=-70;k<=440;k+=17){let X=It(wt(k),xt(k),w),$=St(k);F.push([U(k,$,X-C),U(k,$+D,X-C*.5),U(k,$+D,X+C*.5),U(k,$,X+C)])}O(u,ft(F,!0,!0),B)})(.5,.85,.3,"concrete");for(let w of[.018,.982]){let D=[];for(let C=-70;C<=440;C+=3){let B=It(wt(C),xt(C),w),F=St(C);!(C>-11&&C<8)&&!(C>394&&C<410)&&O(u,me(C-.06,C+.06,F,F+.8,B-.05,B+.05),"galv"),D.push([U(C,F+.48,B-.03),U(C,F+.8,B-.03),U(C,F+.8,B+.03),U(C,F+.48,B+.03)])}O(u,ft(D,!0,!0),"galv")}for(let[w,D]of[[wt,0],[xt,1]]){let C=A[0][D]-1.5,B=A[1][D]+1.5;O(u,ft([C,B].map(F=>[U(F,St(F)-1.1,w(F)-.18),U(F,St(F)+.75,w(F)-.18),U(F,St(F)+.75,w(F)+.18),U(F,St(F)-1.1,w(F)+.18)]),!0,!0),"concrete")}}{let u=s("underpass",{name:"Underpass Jalan Cibaduyut",sheet:"01, 03",desc:"Jalan Cibaduyut melintas di bawah tol. Muka jalannya paling rendah di kawasan ini sehingga menjadi titik genangan.",dims:[["Muka jalan","el. \xB1 684,1\u2013684,5"],["Lebar","\xB1 6,5 m antar dinding"],["Panjang","\xB1 28 m"]]});for(let[_,p]of[[yo,1],[vo,-1]]){let g=[_(e+.4),e+.4],v=[_(t-1),t-1];O(u,bn([[g[0],g[1]],[v[0],v[1]],[v[0]+p*.7,v[1]],[g[0]+p*.7,g[1]]],-.4,3.86),"concrete")}let d=(_,p,g,v)=>{let b=p[0]-_[0],S=p[1]-_[1],A=Math.hypot(b,S),T=[-S/A*.2,b/A*.2];O(u,ft([[_,g],[p,v]].map(([M,w])=>[U(M[0]-T[0],-.4,M[1]-T[1]),U(M[0]-T[0],w,M[1]-T[1]),U(M[0]+T[0],w,M[1]+T[1]),U(M[0]+T[0],-.4,M[1]+T[1])]),!0,!0),"stone")};d([-1.6,-9.6],[.8,-5.5],4.6,2.9),d([.8,-5.5],[3.2,-.8],2.9,2.55),d([3.2,-.8],[10.6,.5],2.55,2.2),d([10.6,.5],[14,.6],2.2,2.05),d([14,.6],[17,-.8],2.05,1.95),d([17,-.8],[27,-2],1.95,1.95),d([27,-2],[44,-2.1],1.95,1.95),d([44,-2.1],[62,-4],1.95,1.95),d([-8.4,-9.4],[-13.5,-3.2],4.6,1.2),d([5.8,-38.2],[8.8,-43.2],4.6,1.3),d([-1.2,-38.4],[-6.4,-42.4],4.6,1.3);let f=Vn([[1.4,-4.8],[3.4,-1.2],[10.4,.1],[14,.2],[17,-1.2],[27,-2.4],[40,-2.5]],2.4);for(let _=0;_<f.length-1;_++){let p=f[_],g=f[_+1],v=So(p[0])+.05,b=Math.hypot(g[0]-p[0],g[1]-p[1]),S=-Math.atan2(g[1]-p[1],g[0]-p[0]);O(u,Wt(p[0],v+.8,p[1],.14,1.7,.14,S),"concrete");for(let A=0;A<3;A++)O(u,Wt((p[0]+g[0])/2,v+.28+A*.47,(p[1]+g[1])/2,b-.12,.45,.06,S),"concrete")}}{let u=s("timbunan",{name:"Timbunan & bahu bawah tol",sheet:"01, 09",desc:"Lereng tol dan bahu bawah selebar 5\u20139 m yang dipakai sebagai jalur saluran buang.",dims:[["Bahu bawah","el. \xB1 686,1\u2013686,4"]]}),d=v=>Math.min(wt(v)+5,Os(v)-_o-.35),m=[4.9,8,12,17,20,27,35,44,53,62,74,87,100,112,125,137,151,165,172,185,201,219,237,252,268,280,291,306,322,330,348,365,373,380,390,396.2],f=[-1.5,-.4,.8,2,3.2,4.1,4.9],_=v=>So(v);O(u,ft(f.map((v,b)=>{let S=wt(v),A=r0(v)-.1,T=b?v:yo(S);return[U(T,St(v),S),U(T,Math.max(_(v),2.4),It(S,A,.62)),U(v,_(v),A)]})),"grass"),O(u,ft(m.map(v=>{let b=Math.max(Os(v),0),S=v<6.2?-3.1-1.15:Os(v)-_o;return[U(v,St(v),wt(v)),U(v,_(v),Math.min(d(v),S-.02)),U(v,Math.min(_(v),zi(v)+0)-.03,S)]})),"grass"),O(u,ft(m.map(v=>{let b=v<6.2?-1.9500000000000002:Os(v)+_o,S=Math.max(r0(v)-.1,b+.05);return v<64?[U(v,zi(v)-.03,b),U(v,_(v),S)]:[U(v,zi(v)-.03,b),U(v,zi(v)-.08,It(b,S,.6)),U(v,-.05,S+1.2)]})),"grass");for(let v of[396])O(u,ft([[U(v,St(v),wt(v)),U(v,-1,wt(v))],[U(v,v<400?So(v):.8,wt(v)+5),U(v,-1,wt(v)+5)],[U(v,.1,Os(v)-_o+(v>400?3:0)),U(v,-1,Os(v)-_o+(v>400?3:0))]]),"stone");let p=v=>[U(v,St(v),xt(v)),U(v,.9,xt(v)-7),U(v,-.03,xt(v)-10)];O(u,ft([5.7,8,14,20,26].map((v,b)=>{let S=b?v:yo(xt(6));return[U(S,St(v),xt(v)),U(v+(b?0:2.6),1.1,xt(v)-(b?5:4)),U(v+(b?0:3.2),-.03,xt(v)-(b?6:4.6))]})),"grass"),O(u,ft([26,31.2-1.2].map(v=>[U(v,St(v),xt(v)),U(v,2.6,xt(v)-1.2),U(v,-.03,xt(v)-1.7)])),"grass"),O(u,ft([30,32.6].map(v=>[U(v,St(v),xt(v)),U(v,1,xt(v)-.4),U(v,-.03,xt(v)-.5)])),"concrete"),O(u,ft([32.6,40,70,110,160,220,280,340,390,396].map((v,b)=>b?p(v):[U(v,St(v),xt(v)),U(v,2.6,xt(v)-1.2),U(v,-.03,xt(v)-1.7)])),"grass"),O(u,ft([408.5,425,440].map(p)),"grass"),O(u,ft([408.5,425,440].map(v=>[U(v,St(v),wt(v)),U(v,1,wt(v)+6),U(v,-.03,wt(v)+9)])),"grass"),O(u,ft([-70,-55,-40,-28,-18,-12].map(v=>[U(v,St(v),wt(v)),U(v,1.3,wt(v)+6),U(v,-.03,wt(v)+8.5)]).concat([[U(vo(wt(-8.3)),St(-8),wt(-8.3)),U(-10.4,2.6,-7),U(-13.3,-.03,-3.3)]])),"grass"),O(u,ft([-70,-50,-30,-14].map(v=>[U(v,St(v),xt(v)),U(v,1.2,xt(v)-5),U(v,-.03,xt(v)-7)]).concat([[U(vo(xt(-1.2)),St(0),xt(-1.2)),U(-3.5,2.4,-40.6),U(-6.4,-.03,-42.6)]])),"grass")}{let u=s("kcic",{name:"Lintasan kereta cepat (KCIC)",sheet:"01, 02",desc:"Lintasan kereta cepat di utara tol. Bentuk struktur layang digambar sebagai konteks; elevasinya tidak tercantum pada gambar.",dims:[["Posisi","sejajar tol, sisi utara"]]}),d=p=>-62.6-.0748*p,m=9.2,f=[-70,60,190,320,440];O(u,ft(f.map(p=>[[-5.6,0],[-5.6,-.35],[-2.6,-.7],[-2,-2.6],[2,-2.6],[2.6,-.7],[5.6,-.35],[5.6,0]].map(([g,v])=>U(p,m+v,d(p)+g))),!0,!0),"concrete");for(let p of[-5.5,5.5])O(u,ft(f.map(g=>[U(g,m,d(g)+p-.1),U(g,m+1.1,d(g)+p-.1),U(g,m+1.1,d(g)+p+.1),U(g,m,d(g)+p+.1)]),!0,!0),"concrete");for(let p of[-3.1,-1.7,1.7,3.1])O(u,ft(f.map(g=>[U(g,m+.3,d(g)+p-.04),U(g,m+.45,d(g)+p-.04),U(g,m+.45,d(g)+p+.04),U(g,m+.3,d(g)+p+.04)]),!0),"steel");for(let p of[-2.4,2.4])O(u,ft(f.map(g=>[U(g,m,d(g)+p-1.3),U(g,m+.3,d(g)+p-1.2),U(g,m+.3,d(g)+p+1.2),U(g,m,d(g)+p+1.3)]),!0),"concrete");for(let p=-54;p<440;p+=36){if(p>388&&p<404)continue;let g=p===18?20:p;O(u,Wt(g,3.2,d(g),2.2,7,3.2),"concrete"),O(u,Wt(g,6.4,d(g),2.4,.7,4.2),"concrete")}for(let p=-60;p<440;p+=45)for(let g of[-1,1])O(u,Wt(p,m+3.6,d(p)+g*5.2,.22,7,.22),"galv"),O(u,Wt(p,m+6,d(p)+g*3.7,.1,.1,3),"galv");for(let p of[-2.4,2.4])O(u,mt(U(-70,m+5.6,d(-70)+p),U(440,m+5.6,d(440)+p),.02,.02,4),"steelDark");za(u);let _=new ue.Group;for(let p=0;p<8;p++){let g=[],b=[[-1.65,.6],[-1.68,2.2],[-1.35,3.6],[-.7,3.95],[.7,3.95],[1.35,3.6],[1.68,2.2],[1.65,.6]],S=(D,C)=>b.map(([B,F])=>U(D,.6+(F-.6)*C,B*(.35+.65*C))),A=p===0?[S(-6,.25),S(-3.5,.6),S(0,.9),S(3,1),S(24.5,1)]:p===7?[S(0,1),S(24.5-3,1),S(24.5,.9),S(24.5+3.5,.6),S(24.5+6,.25)]:[S(0,1),S(24.5,1)],T=new ue.Mesh(ft(A,!0,!0),vt.white);T.position.x=p*(24.5+.4);let M=new ue.Mesh(rs([me(p?1:4,24.5-(p===7?4:1),2.1,2.75,-1.7,1.7).toNonIndexed()]),vt.glass),w=new ue.Mesh(me(p?0:1,24.5-(p===7?1:0),1.2,1.42,-1.69,1.69),vt.wheel);T.add(M,w),_.add(T)}_.rotation.y=Math.atan(.0748),u.add(_),mu.push(p=>{let g=p*34%1100-420;_.position.set(g,m+0,d(g)-2.4),_.visible=g>-260&&g<445}),_.userData.noShadow=!0}let n=[[[-12.7,-7],[-27.9,19.3],[-44.3,52],[-62,88],[-49,88],[-33.8,57.6],[-21.5,37.5],[-10.7,43],[49,69.2],[97,80],[104,80],[100.2,70],[106,50],[105.4,0],[368,-18.6],[374.6,-17],[375,-3],[379,-3],[379,-19],[373,-22],[101,-3.8],[101,48],[96,70],[49,56],[3,34],[-10.5,26.5],[-2.7,7.6],[-1.9,-7],[yo(-9.8),-9.8],[yo(-37.7),-37.7],[7.2,-44],[8.2,-48.5],[10.4,-57],[14.7,-68.6],[40.1,-129],[56,-172],[43,-172],[39.5,-153.6],[19.6,-118.4],[2.4,-68.6],[-1.9,-56.3],[-6,-52],[-70,-47.5],[-70,-42.5],[-7,-46.5],[-4.8,-42],[vo(-37.7),-37.7],[vo(-9.8),-9.8]]],i=ry([[3.05,4.19],[3.05,5.18],[5.61,5.18],[8.09,2.71],[7.39,1.99],[7.2,1.8],[5.1,-.2],[3.05,-.2]]),r=Vn(gf,14).filter(u=>u[0]>160),o=[ry([[-2.7,-.35],[-1.45,-.35],[-1.45,-.03],[-.25,-.03],[-.25,-.25],[3.05,-.25],[3.05,2.75],[.97,2.75],[.97,3.35],[1.36,3.35],[1.36,4.6],[-.39,4.6],[-.39,3.35],[-.03,3.35],[-.03,2.75],[-.25,2.75],[-.25,2.52],[-1.45,2.52],[-1.45,2.85],[-2.7,2.85]]),fr(Wa,1.56),fr([qa(2.2,-.27),[3.45,.35],[4.95,1.5]],.9),fr(ny,1.3),fr(iy,1.1),fr(pf.map(u=>[u[0],u[1]]),u=>pf[u][2]+.36),fr(r,1.9),mf.map(([u,d])=>[u,d]).concat(mf.map(([u,d,m])=>[m,d]).reverse()),Ls(10.4,12.8,-50.8,-48.4)],a=hs.default.union(...o.map(u=>[sy(u)[0]]).map(u=>[u])),l=hs.default.difference(hs.default.union(...n.map(u=>[[...u,u[0]]]).map(u=>[u])),a),c=hs.default.intersection([[[...Ls(-70,440,-170,95),[-70,-170]]]],[[[...Ls(-70,440,-170,95),[-70,-170]]]]),h=hs.default.difference(hs.default.union(...n.map(u=>{let d=u;return[[[...oy(d,1.2),oy(d,1.2)[0]]]]})),l,a,[[[...i,i[0]]]]);{let u=s("jalan",{name:"Jalan Cibaduyut & jalan lingkungan",sheet:"01",desc:"Jalan utama yang menghubungkan Kota Bandung dengan arah Kopo, Kabupaten Bandung.",dims:[["Muka jalan","el. \xB1 684,1\u2013684,6"]]});l.forEach(m=>O(u,ka(m[0].slice(0,-1),0,m.slice(1).map(f=>f.slice(0,-1))),"asphalt")),(m=>{let f=Vn(m,3);for(let _=0;_<f.length-1;_+=2){let p=f[_],g=f[_+1],v=Math.hypot(g[0]-p[0],g[1]-p[1]);O(u,Wt((p[0]+g[0])/2,.012,(p[1]+g[1])/2,v,.012,.12,-Math.atan2(g[1]-p[1],g[0]-p[0])),"mark")}})([[-55,86],[-38,53],[-17.8,20],[-7.2,-3],[-5.2,-9.8],[.9,-37.7],[3.4,-48],[7,-64],[30,-127],[49,-170]])}{let u=s("tanahKawasan",{name:"Tanah kawasan"});hs.default.difference(c,l,a).forEach(f=>O(u,ka(f[0].slice(0,-1),-.004,f.slice(1).map(_=>_.slice(0,-1))),"earth")),h.forEach?.(f=>{try{O(u,ka(f[0].slice(0,-1),.004,f.slice(1).map(_=>_.slice(0,-1))),"concrete")}catch{}});let m=Ls(-70,440,-170,95);O(u,ft([...m,m[0]].map(f=>[U(f[0],-.004,f[1]),U(f[0],-5,f[1])])),"soil")}{let u=s("tanahAsal",{fill:!0});O(u,ka(fr(Wa,1.6),-.002),"asphalt"),O(u,ka(fr([qa(2.2,-.27),[3.45,.35],[4.95,1.5]],.94),-.003),"earth");let d=Vn(gf,14);O(u,ft(d.map(f=>{let _=[f[0],f[1]],p=Math.min(zi(f[0])-.02,So(f[0]));return[U(_[0],p,_[1]-_o-.05),U(_[0],p,_[1]+_o+.05)]})),"grass");let m=-3.1;O(u,me(4.3,6.25,1.2,2.28,m-1.2,m+1.2),"grass")}{let u=s("rumah",{name:"Permukiman & ruko sekitar",sheet:"01",desc:"Tapak bangunan diambil dari siteplan; tinggi dan bentuk atap bersifat ilustrasi.",dims:[["Jumlah tapak","digambar dari lembar 01"]]});cu(23);let d=hs.default.union(a,[[[...Ls(-3,10.8,-4,6.6),[-3,-4]]]],(()=>{let m=[];for(let f=-70;f<=440;f+=15)m.push([f,xt(f)-2]);for(let f=440;f>=-70;f-=15)m.push([f,f>0&&f<396?r0(f)-.2:wt(f)+4]);return[sy(m)]})(),l.length?l:[]);for(let m of ty){if(hs.default.intersection([[[...m,m[0]]]],d).reduce((F,k)=>F+Math.abs(k[0].reduce((X,$,te,J)=>te?X+J[te-1][0]*$[1]-$[0]*J[te-1][1]:0,0))/2,0)>1.5)continue;let p=m.slice(),g=(F,k)=>Math.hypot(F[0]-k[0],F[1]-k[1]);g(p[0],p[1])<g(p[1],p[2])&&(p=[p[1],p[2],p[3],p[0]]);let b=g(p[0],p[1])*g(p[1],p[2])>230,S=b?5.5+Ge()*2.5:(Ge()<.35?6.4:3.4)+Ge()*.6,A=[(p[0][0]+p[2][0])/2,(p[0][1]+p[2][1])/2],T=p.map(F=>[It(F[0],A[0],.02),It(F[1],A[1],.02)]);O(u,bn(T,0,S),Ge()<.75?"plaster":"concrete");let M=g(p[1],p[2]),w=b?1.3:Math.min(2.4,M*.28),D=p.map(F=>[A[0]+(F[0]-A[0])*1.05,A[1]+(F[1]-A[1])*1.06]),C=[(D[1][0]+D[2][0])/2,(D[1][1]+D[2][1])/2],B=[(D[0][0]+D[3][0])/2,(D[0][1]+D[3][1])/2];if(Ge()<.18&&!b)O(u,bn(p,S,S+.5,[T.map(F=>[It(F[0],A[0],.04),It(F[1],A[1],.04)])]),"concrete");else{let F=(k,X)=>U(k[0],X,k[1]);O(u,ft([[F(D[0],S-.1),F(B,S+w),F(D[3],S-.1)],[F(D[1],S-.1),F(C,S+w),F(D[2],S-.1)]]),b?"seng":"roof");for(let[k,X,$]of[[T[0],T[3],B],[T[1],T[2],C]]){let te=[It($[0],A[0],.05),It($[1],A[1],.05)],J=new ue.BufferGeometry().setFromPoints([F(k,S),F(X,S),F(te,S+w*.95)]);J.computeVertexNormals(),O(u,J,"plaster")}}for(let F=0;F<4;F++){let k=T[F],X=T[(F+1)%4],$=g(k,X),te=Math.floor($/3.2),J=-Math.atan2(X[1]-k[1],X[0]-k[0]);for(let le=0;le<te;le++)for(let ne=0;ne<(S>5&&!b?2:1);ne++){let oe=(le+.5)/te;O(u,Wt(It(k[0],X[0],oe),1.6+ne*3,It(k[1],X[1],oe),le===0&&!ne?.95:1.3,le===0&&!ne?2.1:1.1,.08,J).translate(0,le===0&&!ne?-.5:0,0),le===0&&!ne?"door":"glass")}}}}for(let u of Un.children)u.userData.geo&&Object.keys(u.userData.geo).length&&za(u);return jE(),QE(),Un}var ry=s=>s.map(e=>qa(...e));function oy(s,e){let n=s.reduce((i,r,o)=>{let a=s[(o+1)%s.length];return i+r[0]*a[1]-a[0]*r[1]},0)>0?1:-1;return s.map((i,r)=>{let o=s[(r+s.length-1)%s.length],a=s[(r+1)%s.length],l=[i[0]-o[0],i[1]-o[1]],c=[a[0]-i[0],a[1]-i[1]],h=Math.hypot(...l)||1,u=Math.hypot(...c)||1,d=l[1]/h+c[1]/u,m=-l[0]/h-c[0]/u,f=Math.hypot(d,m)||1;return[i[0]+d/f*e*n*1.05,i[1]+m/f*e*n*1.05]})}function jE(){let s=as("vegetasi",Un,{name:"Vegetasi"});cu(5);let e=[],t=(p,g,v,b)=>e.push([p,v,g,b]);for(let p of[14,20,24.5,34,38,41,46,49.5,53,57,61,66])t(p,It(wt(p)+3.4,Os(p)-1.8,.3),So(p)+.3,.55+Ge()*.35);for(let p of[[-22,-3],[-26,-1],[-49,2],[-52,0]])t(p[0],p[1],0,.8+Ge()*.3);for(let p=0;p<30;p++)t(108+p*9.2+Ge()*4,8+Ge()*26-p*.6,0,.7+Ge()*.7);for(let p=0;p<26;p++)t(70+p*12.5+Ge()*6,-76-p*.9-Ge()*8,0,.6+Ge()*.6);for(let p=0;p<14;p++)t(408+Ge()*26,-18+p*7,0,.7+Ge()*.7);for(let p=0;p<10;p++)t(-66+Ge()*18,-70-p*9,0,.7+Ge()*.6);let n=new ue.CylinderGeometry(.09,.16,2.6,7);n.translate(0,1.3,0);let i=[];for(let[p,g,v,b]of[[0,3.6,0,1.5],[.9,3.1,.3,1.05],[-.8,3.2,-.4,1.1],[.1,3,-.95,1],[-.2,3.1,.95,1],[0,4.5,.1,.95]]){let S=new ue.IcosahedronGeometry(b,2),A=S.attributes.position;for(let T=0;T<A.count;T++){let M=1+.13*Math.sin(A.getX(T)*7+p*3)*Math.sin(A.getY(T)*6+g)*Math.cos(A.getZ(T)*7+v);A.setXYZ(T,A.getX(T)*M,A.getY(T)*M*.86,A.getZ(T)*M)}S.computeVertexNormals(),S.translate(p,g,v),i.push(S)}let r=rs(i),o=(p,g)=>new ue.InstancedMesh(p,g,e.length),a=o(n,vt.trunk),l=o(r,vt.leaf),c=new ue.Object3D,h=new ue.Color;e.forEach(([p,g,v,b],S)=>{c.position.set(p,g,v),c.scale.set(b,b*(.9+Ge()*.35),b),c.rotation.y=Ge()*6,c.updateMatrix(),a.setMatrixAt(S,c.matrix),l.setMatrixAt(S,c.matrix),l.setColorAt(S,h.setHSL(.24+Ge()*.06,.35+Ge()*.15,.55+Ge()*.25))}),a.castShadow=l.castShadow=!0,l.receiveShadow=!0,s.add(a,l);let u=[];for(let p=0;p<9;p++){let g=p/9*6.28,v=.12+Ge()*.12,b=.55+Ge()*.5,S=new ue.BufferGeometry().setFromPoints([U(Math.cos(g)*.05-.02,0,Math.sin(g)*.05),U(Math.cos(g)*.05+.02,0,Math.sin(g)*.05),U(Math.cos(g)*(v+.18),b,Math.sin(g)*(v+.18))]);S.computeVertexNormals(),u.push(S)}let d=rs(u),m=1500,f=new ue.InstancedMesh(d,vt.leaf2,m);for(let p=0;p<m;p++){let g=p<900?It(6,70,Ge()):It(70,390,Ge()),v=Ge()*.85,b=It(wt(g)+.4,Math.min(wt(g)+5,Os(g)-1.3),v),S=It(St(g),So(g),v);c.position.set(g,S-.03,b);let A=.6+Ge()*.7;c.scale.set(A*1.2,A,A*1.2),c.rotation.y=Ge()*6,c.updateMatrix(),f.setMatrixAt(p,c.matrix),f.setColorAt(p,h.setHSL(.2+Ge()*.08,.4,.6+Ge()*.25))}f.receiveShadow=!0,s.add(f);let _=as("lampu",Un,{name:"Lampu & tiang"});for(let p=-50;p<430;p+=38){let g=St(p),v=It(wt(p),xt(p),.5);O(_,mt(U(p,g,v),U(p,g+9,v),.1,.06,8),"galv");for(let b of[-1,1])O(_,mt(U(p,g+8.9,v),U(p,g+9.4,v+b*2),.04,.04,6),"galv"),O(_,Wt(p,g+9.4,v+b*2.2,.25,.1,.7),"white")}for(let[p,g]of[[-24,20],[-36,43],[14,-73],[25,-100],[38,-130]])O(_,mt(U(p,0,g),U(p,8,g),.12,.09,8),"concrete"),O(_,Wt(p,7.4,g,1.6,.1,.1,.5),"steelDark");za(_)}function QE(){let s=as("kendaraan",Un,{name:"Kendaraan & orang"});cu(9);let e=["#e9e9e4","#22262a","#8b1f24","#2c4d74","#b9bdc0","#d6d2c4","#4a5a3f"],t=S=>new ue.MeshStandardMaterial({color:S,roughness:.35,metalness:.3}),n=e.map(t),i=(S,A,T)=>rs(S.flatMap(M=>[-T,T].map(w=>mt(U(M,A,w-.1),U(M,A,w+.1),A,A,14)))),r=(S,A)=>{let T=new ue.Shape(S.map(w=>new ue.Vector2(...w))),M=new ue.ExtrudeGeometry(T,{depth:A-.16,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:2});return M.translate(0,0,-(A-.16)/2),M},o=r([[-2.05,.35],[2.05,.35],[2.1,.75],[1.25,.95],[-2.05,1]],1.7),a=r([[-1.95,1],[1.15,.95],[.45,1.5],[-1.75,1.55]],1.5),l=i([-1.3,1.3],.32,.78),c=r([[-3.6,.9],[1.6,.9],[1.6,3.1],[-3.6,3.1]],2.2),h=r([[1.8,.6],[3.5,.6],[3.5,1.5],[3.2,2.4],[1.8,2.4]],2.05),u=i([-2.6,-1.6,2.6],.48,.95),d=(S,A)=>{let T=new ue.Group;return S?T.add(new ue.Mesh(c,n[[0,4,5][A%3]]),new ue.Mesh(h,n[A%n.length]),new ue.Mesh(u,vt.black)):T.add(new ue.Mesh(o,n[A%n.length]),new ue.Mesh(a,vt.glass),new ue.Mesh(l,vt.black)),T.children.forEach(M=>{M.castShadow=!0}),T};for(let S=0;S<26;S++){let A=S%5===4,T=d(A,S),M=[.14,.26,.38,.62,.74,.86][S%6],w=M<.5?1:-1,D=(A?17:23)+Ge()*4,C=Ge()*510;s.add(T);let B=Math.atan(.0725);mu.push(F=>{let k=(C+F*D)%510,X=w>0?-70+k:440-k;T.position.set(X,St(X)+.03,It(wt(X),xt(X),M)),T.rotation.y=B+(w<0?Math.PI:0)})}let m=Vn([[-52,84],[-36,50],[-16.8,17],[-7.6,-2],[-5.2,-9.8],[-.4,-37.7],[2,-48],[6,-64],[28,-126],[46,-168]],1),f=new ue.Group;f.name="jalanTraffic",s.add(f);let _=rs([i([-.6,.6],.29,.02),me(-.45,.4,.45,.75,-.13,.13)].map(S=>S.index?S.toNonIndexed():S).map(S=>(S.deleteAttribute("uv"),S))),p=(()=>{let S=new ue.CapsuleGeometry(.2,.5,4,10);return S.translate(-.15,1.15,0),S})(),g=(()=>{let S=new ue.SphereGeometry(.15,14,10);return S.translate(-.08,1.7,0),S})();for(let S=0;S<13;S++){let A=S%3!==0,T=A?new ue.Group:d(!1,S+2);A&&(T.add(new ue.Mesh(_,n[S*3%7]),new ue.Mesh(p,[vt.cloth,vt.orange,vt.door][S%3]),new ue.Mesh(g,n[S*5%7])),T.children.forEach(C=>C.castShadow=!0));let M=S%2?1:-1,w=Ge()*m.length,D=A?6:5;f.add(T),mu.push(C=>{let B=(w+C*D)%(m.length-1);M<0&&(B=m.length-1.001-B);let F=Math.floor(B),k=B-F,X=m[F],$=m[F+1],te=Math.hypot($[0]-X[0],$[1]-X[1]),J=[-($[1]-X[1])/te,($[0]-X[0])/te],le=M*(A?1.45:1.25)-.45;T.position.set(It(X[0],$[0],k)+J[0]*le,.02,It(X[1],$[1],k)+J[1]*le),T.rotation.y=-Math.atan2($[1]-X[1],$[0]-X[0])+(M<0?Math.PI:0)})}let v=(S,A,T,M,w=0)=>{let D=new ue.Group,C=new ue.Mesh(new ue.CapsuleGeometry(.19,.42,4,12),M);C.position.y=1.14;let B=new ue.Mesh(new ue.SphereGeometry(.12,14,12),vt.skin);B.position.y=1.62;let F=new ue.Mesh(new ue.SphereGeometry(.14,14,8,0,6.3,0,1.5),vt.yellow);F.position.y=1.64;for(let k of[-.09,.09]){let X=new ue.Mesh(new ue.CapsuleGeometry(.075,.65,3,8),vt.cloth);X.position.set(0,.42,k),D.add(X)}for(let k of[-1,1]){let X=new ue.Mesh(new ue.CapsuleGeometry(.055,.5,3,8),M);X.position.set(0,1.12,k*.25),X.rotation.x=k*-.12,D.add(X)}return D.add(C,B,F),D.position.set(S,T,A),D.rotation.y=w,D.children.forEach(k=>k.castShadow=!0),D},b=new ue.Group;b.name="petugas",b.add(v(...qa(6.9,3.4),.3,vt.orange,1),v(...qa(-.9,5.1),0,vt.white,2.5)),s.add(b)}var pr=[{id:"kawasan",t:"Kawasan proyek",d:"Rumah pompa berada di sisi selatan Jalan Tol Purbaleunyi, tepat di mulut underpass Jalan Cibaduyut. Kali Cangkuang mengalir sekitar 390 m di sebelah timur.",cam:[[-66,126,174],[130,-4,-24]],s:{net:!0}},{id:"masalah",t:"Masalah: underpass tergenang",d:"Muka jalan di underpass paling rendah di kawasan ini. Saat hujan lebat, genangan mencapai \xB1 0,50 m dan baru surut setelah 4\u20136 jam.",cam:[[-16,5.2,15],[-3.5,1.2,-12]],s:{existing:!0,flood:.5,rain:!0,off:["jalanTraffic"]}},{id:"usulan",t:"Usulan: saluran terbuka yang tersambung",d:"Air dari utara tol masuk saluran terbuka di underpass, ditarik ke rumah pompa, lalu dibuang lewat saluran terbuka di tepi tol sampai Kali Cangkuang.",cam:[[181,284,338],[182,0,-38]],s:{net:!0}},{id:"underpass",t:"Saluran terbuka di dalam underpass",d:"Saluran selebar 1,20 m menyusur dinding timur, menggantikan pipa tertanam. Terbuka sehingga mudah dibersihkan, dengan kansteen dan pagar di sisi kendaraan.",cam:[[-6.6,2.3,-3.2],[1.2,.2,-26]],s:{lb:["Saluran terbuka underpass"]}},{id:"inlet",t:"Inlet dan saringan sampah",d:"Air masuk Inlet-A, limpasan jalan masuk Inlet-B. Tiga saringan tegak menahan sampah sebelum air jatuh ke ruang pompa.",cam:[[-5.6,3.6,-4.6],[-.7,-.4,-1.6]],s:{off:["kendaraan"],lb:["Inlet-A","Inlet-B"]}},{id:"eksterior",t:"Eksterior rumah pompa",d:"Ruang panel bersudut lima dengan listplang beton 0,70 m, panel batu alam, dan teras. Portal baja kuning dipakai mengangkat pompa saat servis.",cam:[[-9.5,3.4,11.5],[.6,1.75,1.2]],s:{off:["jalanTraffic"],lb:["Inlet-A","Inlet-B","Ruang pompa","Ruang panel"]}},{id:"interior",t:"Interior ruang panel dan perpipaan",d:"Tiap pompa punya katup gerbang dan katup balik DN200, lalu menyatu di header DN350. Panel listrik berdiri di lantai +0,50 m.",cam:[[9.4,3.7,4.6],[3.9,1.15,1.75]],local:!0,s:{view:"studio",off:["atap","dindingMiring","tanah","tulangan"]}},{id:"potongan",t:"Potongan B-B: cara kerja pompa",d:"Air jatuh dari inlet ke bak sedalam 3,39 m. Dua pompa celup mengangkatnya ke pipa di atas muka jalan, lalu keluar menuju saluran buang.",cam:[[1.7,.1,20.2],[1.7,-.8,1]],local:!0,s:{view:"studio",cut:["z",2.17],dims:!0,off:["tulangan","pagar"]}},{id:"urai",t:"Susunan komponen",d:"Bangunan diurai per bagian: fondasi, bak, pompa, perpipaan, tutup, portal, dinding, dan atap.",cam:[[-13,8,18.5],[2.2,2.1,1.6]],local:!0,s:{view:"studio",explode:1,off:["tanah","tulangan","airLokal","airBak"]}},{id:"tulangan",t:"Tulangan beton",d:"Dinding ruang pompa memakai \xD812-15 dua lapis, kolom sudut 8-\xD816, dan pelat atap \xD810-10 dua lapis.",cam:[[-9.5,5.6,15.5],[2.6,-.1,1.6]],local:!0,s:{view:"studio",rebar:!0,off:["tanah","airLokal","airBak","pompa","pipa","panel","tutup","pagar","gantry","kisi","saringan","pintu","lantai","dindingMiring"]}},{id:"buang",t:"Saluran buang di tepi tol",d:"Keluar dari pompa, air mengalir dengan gravitasi di bahu bawah tol. Saluran ini mengisi ruas yang sekarang belum punya saluran.",cam:[[1.5,8.2,-2.6],[26,.4,-4.4]],s:{off:["vegetasi"],lb:["Saluran buang","Saluran lama"]}},{id:"cangkuang",t:"Bermuara di Kali Cangkuang",d:"Saluran berakhir di tebing barat Kali Cangkuang. Dasar saluran lebih tinggi dari dasar sungai sehingga air jatuh bebas.",cam:[[414,11,-1],[395,-1.2,-25]],s:{lb:["Kali Cangkuang","Muara saluran buang"]}},{id:"hasil",t:"Sesudah: air punya jalan keluar",d:"Air hujan masuk ke saluran dan ditarik pompa, tidak lagi menunggu surut di jalan. Kapasitas akhirnya ditetapkan lewat hitungan hidrolika.",cam:[[-16,5.2,15],[-1.8,1.2,-12]],s:{lb:["Saluran terbuka underpass","Inlet-A","Inlet-B","Ruang pompa"]}}],uy=[["kendaraan","Kendaraan & orang"],["rumah","Bangunan sekitar"],["vegetasi","Pohon & rumput"],["kcic","Lintasan kereta cepat"],["tol","Jalan tol & timbunan"],["atap","Atap rumah pompa"],["dinding","Dinding depan & samping"],["dindingMiring","Dinding sisi miring"],["tutup","Tutup ruang pompa"],["pagar","Pagar pengaman"],["gantry","Portal baja"]],a0=[["Rumah pompa",["chamber","pompa","pipa","panel","dinding","dindingMiring","pintu","lantai","atap","kolom","fondasi","tutup","pagar","gantry","tulangan"]],["Penangkap air",["inletA","inletB","kisi","saringan","stub"]],["Saluran usulan",["salUnderpass","penghubung","pipaKeluar","salTol"]],["Kawasan",["underpass","tol","gt2","gorong","salLama","drainUtara","cangkuang","kcic"]],["Gambar 2022",["pipa2022","tutupStub"]]],xf=[["A","z",3.91],["B","z",2.17],["C","z",1.24],["D","x",-2.09],["E","x",.35],["F","x",1.59]],hy=[["site","Rumah pompa",.8,6,.4],["site","Underpass Jl. Cibaduyut",-4,7,-24],["site","Jalan Tol Purbaleunyi",150,7,-35],["site","Kereta cepat",230,18,-80],["site","Kali Cangkuang",399,3,12],["site","Saluran buang terbuka \xB1 392 m",225,4,-14,0,"terbuka"],["site","Pipa HDPE \xB1 400 m",225,4,-19,0,"pipa"],["site","Groundtank 2",11.6,4,-49.6],["site","Gorong-gorong \xD81 m",30.4,6.6,-22],["near","Inlet-A",-2.1,.3,1.25,1],["near","Inlet-B",.48,.3,4,1],["near","Ruang pompa",1.4,1.9,1.25,1],["near","Ruang panel",5.2,4.5,2,1],["near","Saluran terbuka underpass",-1.6,1.4,-13,0,"terbuka"],["near","Saluran penghubung",3.6,.7,.5,0,"terbuka"],["near","Saluran lama",14,.3,5.5],["near","Kali Cangkuang",402,-1,-27],["near","Muara saluran buang",396.4,.4,-25.2],["near","Saluran buang",20,2.6,-4.4,0,"terbuka"],["studio","Pompa celup",1.6,-2.3,1.85,1],["studio","Header DN350",4.55,1.25,2.3,1],["studio","Katup gerbang",3.53,1.75,1.85,1],["studio","Panel listrik",3.4,2.5,3.1,1],["studio","Inlet-A",-2.1,.25,1.25,1],["studio","Portal WF 200.100.7",1,4.8,1.25,1]],l0=[[[0,-4.3,2.2],[2.8,-4.3,2.2],"2,80"],[[-.25,-4.7,2.2],[3.05,-4.7,2.2],"3,30"],[[-3.3,0,2.2],[-3.3,-1,2.2],"1,00"],[[.35,-3.39,2.3],[.35,-1,2.3],"2,39"],[[-3.3,-1,2.2],[-3.3,-3.39,2.2],"2,39"],[[-.65,5.05,2.2],[3.45,5.05,2.2],"4,10"],[[8.9,3.5,2.2],[8.9,4.2,2.2],"0,70"],[[8.9,.5,2.2],[8.9,3.5,2.2],"3,00"],[[8.9,0,2.2],[8.9,.5,2.2],"0,50"],[[-1.45,.75,2.2],[-.25,.75,2.2],"1,20"],[[-2.5,.75,2.2],[-1.7,.75,2.2],"0,80"],[[3.22,3.2,2.2],[7.1,3.2,2.2],"3,88"]];l0.splice(3,1);var tt=s=>document.querySelector(s),gy=new URLSearchParams(location.search),gr=gy.has("shot"),d0=matchMedia("(prefers-reduced-motion: reduce)").matches,jt;try{jt=new ue.WebGLRenderer({antialias:!0,stencil:!0,preserveDrawingBuffer:gr,powerPreference:"high-performance"})}catch(s){throw tt("#load").innerHTML="<p>Peramban ini tidak mendukung WebGL. Buka halaman ini di Chrome, Edge, atau Safari terbaru.</p>",s}jt.setPixelRatio(gr?devicePixelRatio:Math.min(devicePixelRatio,2));jt.shadowMap.enabled=!0;jt.shadowMap.type=ue.PCFShadowMap;jt.shadowMap.autoUpdate=!1;jt.toneMapping=ue.ACESFilmicToneMapping;jt.toneMappingExposure=.8;jt.localClippingEnabled=!0;tt("#gl").append(jt.domElement);var wf=new lf;wf.domElement.className="labels";tt("#gl").append(wf.domElement);var hn=new ue.Scene,gn=new ue.PerspectiveCamera(42,1,.15,2200),Hn=new af(gn,jt.domElement);Hn.enableDamping=!gr;Hn.dampingFactor=.08;Hn.maxPolarAngle=1.62;Hn.minDistance=1.2;Hn.maxDistance=620;Hn.zoomToCursor=!0;var c0=(s,e)=>{let t=document.createElement("canvas");t.width=4,t.height=256;let n=t.getContext("2d"),i=n.createLinearGradient(0,0,0,256);i.addColorStop(0,s),i.addColorStop(.62,e),i.addColorStop(1,e),n.fillStyle=i,n.fillRect(0,0,4,256);let r=new ue.CanvasTexture(t);return r.colorSpace=ue.SRGBColorSpace,r},u0={site:c0("#9fc3da","#e6edee"),studio:c0("#cfd9d9","#f0f3f2"),rain:c0("#8b979d","#c3cacb")};{let s=new hu;s.scale.setScalar(4e3);let e=s.material.uniforms;e.turbidity.value=4,e.rayleigh.value=.7,e.mieCoefficient.value=.004,e.sunPosition.value.set(-.5,.75,.55);let t=new ue.Scene;t.add(s);let n=new ue.Mesh(new ue.CircleGeometry(3e3,32).rotateX(-1.571),new ue.MeshBasicMaterial({color:"#6f7466"}));n.position.y=-20,t.add(n);let i=new ue.PMREMGenerator(jt);hn.environment=i.fromScene(t,.03,.1,8e3).texture,hn.environmentIntensity=.17}var Gi=new ue.DirectionalLight("#ffeccb",2.15);Gi.castShadow=!0;Gi.shadow.mapSize.setScalar(gr?4096:innerWidth<800?1536:3072);Gi.shadow.bias=-4e-4;Gi.shadow.normalBias=.035;hn.add(Gi,Gi.target);var xy=new ue.HemisphereLight("#e9ebe6","#b3aea2",.62);hn.add(xy);hn.fog=new ue.Fog("#e6edee",320,1100);var Ef=new ue.Mesh(new ue.CircleGeometry(1500,64).rotateX(-Math.PI/2),new ue.MeshStandardMaterial({color:"#b9c5c2",roughness:1}));Ef.position.y=-5.02;Ef.receiveShadow=!0;hn.add(Ef);await Promise.all(['600 40px "Barlow Condensed"',"500 16px Barlow",'700 40px "Barlow Condensed"'].map(s=>document.fonts.load(s).catch(()=>0)));await new Promise(s=>setTimeout(s,30));Q_();cy();hn.add(Lt,Un);{let s=ei.pipa2022,e=Vn([[5,-3.1],[6.5,-4.4],[44,-7.4],[137,-13.4],[201,-17.5],[291,-23.5],[365,-28],[388,-29.5],[398,-27.2]],4);gu.push({P:e.map(t=>[t[0],1.95,t[1]]),w:.9,c:s,kind:"pipa"})}var h0=(()=>{let s=new ue.RingGeometry(.01,1,72,14).rotateX(-Math.PI/2),e=s.attributes.position,t=new Float32Array(e.count*4);for(let r=0;r<e.count;r++){let o=Math.hypot(e.getX(r),e.getZ(r));t.set([1,1,1,po((1-o)*4,0,1)],r*4)}s.setAttribute("color",new ue.BufferAttribute(t,4));let n=rf("#5d4f33",.93,.16);n.vertexColors=!0,n.envMapIntensity=.55,n.roughness=.2,n.normalMap=ki.ripple.clone(),n.normalMap.repeat.set(26,26);let i=new ue.Mesh(s,n);return i.scale.set(62,1,62),i.position.set(-3,0,-20),i.renderOrder=7,hn.add(i),i})(),f0=(()=>{let e=new Float32Array(15600);for(let i=0;i<2600;i++){let r=Math.random()*60-30,o=Math.random()*26,a=Math.random()*60-30;e.set([r,o,a,r+.05,o+.7,a],i*6)}let t=new ue.BufferGeometry;t.setAttribute("position",new ue.BufferAttribute(e,3));let n=new ue.LineSegments(t,new ue.LineBasicMaterial({color:"#e8f0f4",transparent:!0,opacity:.42}));return n.frustumCulled=!1,n.visible=!1,hn.add(n),n})(),eT={masuk:"#12b5e5",buang:"#0b6fd1",lama:"#5a8f8c",sungai:"#2b8a86",pipa:"#0b6fd1"},p0=[],_y=[];for(let s of gu){let e=new hr({color:eT[s.kind],linewidth:s.kind==="sungai"?7:s.kind==="lama"?3.5:6,transparent:!0,opacity:.95,depthTest:!1}),t=new ff(new Ha().setPositions(s.P.flat()),e);t.renderOrder=20,hn.add(t),p0.push([t,s]);let n=[0];for(let a=1;a<s.P.length;a++)n.push(n[a-1]+U(...s.P[a]).distanceTo(U(...s.P[a-1])));s.len=n;let i=new ue.PlaneGeometry(1,1).rotateX(-Math.PI/2),r=vt.flow.clone(),o=new ue.InstancedMesh(i,r,Math.min(90,Math.max(3,Math.ceil(n.at(-1)/2.6))));o.frustumCulled=!1,o.renderOrder=21,hn.add(o),_y.push([o,s])}var mr=new ue.Object3D;function tT(s,e){let t=po(e/70,1,6);for(let[n,i]of _y){if(n.visible=ge.view==="site"&&ge.flow&&vf(i.c),!n.visible)continue;n.material.depthTest=e<75;let r=i.len.at(-1),o=Math.max(2.6*t,r/n.count),a=Math.min(n.count,Math.floor(r/o));for(let l=0;l<n.count;l++){if(l>=a){mr.scale.setScalar(0),mr.updateMatrix(),n.setMatrixAt(l,mr.matrix);continue}let c=(l*o+s*1.6*Math.sqrt(t))%(a*o),h=1;for(;h<i.len.length-1&&i.len[h]<c;)h++;let u=i.P[h-1],d=i.P[h],m=po((c-i.len[h-1])/(i.len[h]-i.len[h-1]||1),0,1);mr.position.set(It(u[0],d[0],m),It(u[1],d[1],m)+.03*t,It(u[2],d[2],m)),mr.rotation.y=Math.atan2(-(d[0]-u[0]),-(d[2]-u[2]));let f=i.w*(e<75?.62:1)*t;mr.scale.set(f,1,f),mr.updateMatrix(),n.setMatrixAt(l,mr.matrix)}n.instanceMatrix.needsUpdate=!0}}var nT=hy.map(([s,e,t,n,i,r,o])=>{let a=document.createElement("div");a.className="lb "+s,a.textContent=e;let l=new uu(a);return l.center.set(.5,1.15),l.position.copy(r?ni(t,n,i):U(t,n,i)),hn.add(l),{o:l,g:s,only:o,t:e}}),Sf=new ue.Group;Lt.add(Sf);{let s=[];for(let[e,t,n]of l0){let i=U(...e),r=U(...t),o=r.clone().sub(i).normalize(),a=Math.abs(o.y)>.5?U(1,0,0):U(0,1,0);s.push(i,r);for(let h of[i,r])s.push(h.clone().addScaledVector(a,-.12),h.clone().addScaledVector(a,.12));let l=document.createElement("div");l.className="dm",l.textContent=n;let c=new uu(l);c.position.copy(i).lerp(r,.5),Sf.add(c)}Sf.add(new ue.LineSegments(new ue.BufferGeometry().setFromPoints(s),new ue.LineBasicMaterial({color:"#b3261e"})))}var Mf=new ue.Plane(U(0,0,-1),0),dy={concrete:"concrete",concreteNew:"concrete",plaster:"brick",soil:"soil",stone:"stone",sand:"sand",tile:"concrete"},fy={concrete:"#a9b0b0",brick:"#c4714f",soil:"#a98a63",stone:"#7f8784",sand:"#e2cf9b"},bf=[];{let s=[];Lt.traverse(r=>{r.isMesh&&dy[r.userData.mk]&&!["kisi"].includes(r.userData.comp)&&s.push(r)});let e=Object.keys(fy),t=(r,o)=>new ue.MeshBasicMaterial({depthWrite:!1,depthTest:!1,colorWrite:!1,side:r,clippingPlanes:[Mf],stencilWrite:!0,stencilFunc:ue.AlwaysStencilFunc,stencilFail:o,stencilZFail:o,stencilZPass:o}),n=t(ue.BackSide,ue.IncrementWrapStencilOp),i=t(ue.FrontSide,ue.DecrementWrapStencilOp);e.forEach((r,o)=>{for(let h of s.filter(u=>dy[u.userData.mk]===r)){let u=new ue.Mesh(h.geometry,n),d=new ue.Mesh(h.geometry,i);u.renderOrder=d.renderOrder=-20+o*2,u.userData.cap=d.userData.cap=!0,u.visible=d.visible=!1,h.add(u,d),bf.push(u,d)}let a=ki.hatch.clone();a.repeat.set(r==="soil"?28:70,r==="soil"?28:70);let l=new ue.MeshBasicMaterial({color:fy[r],map:a,side:ue.DoubleSide,stencilWrite:!0,stencilRef:0,stencilFunc:ue.NotEqualStencilFunc,stencilFail:ue.ReplaceStencilOp,stencilZFail:ue.ReplaceStencilOp,stencilZPass:ue.ReplaceStencilOp,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1-o}),c=new ue.Mesh(new ue.PlaneGeometry(40,40),l);c.renderOrder=-19+o*2,c.onAfterRender=h=>h.clearStencil(),c.userData.cap=!0,c.visible=!1,c.userData.isPlane=!0,Lt.add(c),bf.push(c)})}var m0={view:"site",design:"terbuka",existing:!1,off:[],net:!1,flow:!0,labels:!0,dims:!1,rebar:!1,flood:0,rain:!1,cut:null,explode:0,iso:null,lb:null},ge={...m0},Vi=0,iT=new ue.MeshStandardMaterial({color:"#c9d6d6",transparent:!0,opacity:.13,depthWrite:!1,side:ue.DoubleSide});Lt.traverse(s=>{s.isMesh&&(s.userData.mat=s.material)});var vf=s=>{let e=s.userData,t=s.name;return ge.iso?t===ge.iso:e.fill?ge.view==="site"&&(ge.design==="pipa"||ge.existing):e.only&&e.only!==ge.design||ge.existing&&e.new?!1:t==="tulangan"?ge.rebar:t==="tanah"?ge.view==="studio"&&!!ge.cut&&!ge.off.includes(t):ge.off.includes(t)||ge.off.includes("tol")&&["timbunan"].includes(t)?!1:(ge.cut&&["inletB","fondasi"].includes(t),!0)},Mo=0,_f=0;function fs(){let s=ge.view==="site"&&!ge.iso;Un.children.forEach(i=>i.visible=vf(i)&&(s||ge.iso===i.name)),Lt.children.forEach(i=>{i.userData.id&&(i.visible=vf(i)&&!(ge.existing&&s))});let e=!!ge.iso;Un.visible=s||e&&Un.children.some(i=>i.name===ge.iso),Ef.visible=s,Un.getObjectByName("petugas").visible=!ge.existing,ei.jalan&&(Un.getObjectByName("jalanTraffic").visible=!ge.off.includes("jalanTraffic")),hn.background=ge.rain?u0.rain:s?u0.site:u0.studio,hn.fog.near=s?320:900,hn.fog.far=s?1100:2e3,hn.fog.color.set(ge.rain?"#c3cacb":"#e6edee"),Gi.intensity=ge.rain?.7:2.15,xy.intensity=ge.rain?.85:s?.62:.72,f0.visible=ge.rain&&s,Sf.visible=ge.dims&&!s&&!e;let t=ge.rebar&&!e;Lt.traverse(i=>{i.isMesh&&i.userData.mat&&(i.material=t&&["chamber","fondasi","kolom","atap","dinding","dindingMiring","inletA","inletB","stub"].includes(i.userData.comp)&&!i.userData.text?iT:i.userData.mat),i.userData.text&&(i.visible=!t)});for(let[i,r]of p0)i.visible=s&&ge.net&&vf(r.c);let n=ge.cut&&!s&&!e;if(n){let[i,r]=ge.cut;Lt.updateMatrixWorld();let o=(i==="z"?U(0,0,-1):U(1,0,0)).transformDirection(Lt.matrixWorld),a=ni(i==="x"?r:0,0,i==="z"?r:0);Mf.setFromNormalAndCoplanarPoint(o,a),bf.forEach(l=>{l.userData.isPlane&&(l.position.set(i==="x"?r:2,0,i==="z"?r:2),l.rotation.set(0,i==="x"?-Math.PI/2:0,0))})}bf.forEach(i=>i.visible=!!n);for(let i in vt){if(i==="flow")continue;let r=n?[Mf]:null;(vt[i].clippingPlanes?.length||0)!==(r?1:0)&&(vt[i].clippingPlanes=r,vt[i].needsUpdate=!0)}Lt.children.forEach(i=>i.children.forEach(r=>{r.userData.text&&n&&(r.visible=!1)})),yu=3,oT()}var yu=3,ii=null;function Ya(s,e,t=1700){if(gr||d0||!t){gn.position.copy(s),Hn.target.copy(e),Hn.update(),yu=3;return}ii={p0:gn.position.clone(),t0:Hn.target.clone(),p1:s,t1:e,s:performance.now(),ms:t}}function Su(s,e){let t=innerWidth/innerHeight;if(t<1.15){let n=po(1.15/t,1,2.1);return e.clone().add(s.clone().sub(e).multiplyScalar(n))}return s}function ds(s,e){Vi=(s+pr.length)%pr.length;let t=pr[Vi],n=t.local?r=>ni(...r):r=>U(...r);ge={...m0,design:ge.design,labels:ge.labels,off:[],...t.s},ge.off=[...t.s.off||[]],["usulan","underpass","buang"].includes(t.id)&&(ge.design="terbuka"),fs();let i=n(t.cam[1]);Ya(Su(n(t.cam[0]),i),i,e),tt("#cap h2").textContent=t.t,tt("#cap p").textContent=t.d,tt("#no").textContent=`${Vi+1} / ${pr.length}`,document.querySelectorAll("#scn button").forEach((r,o)=>r.setAttribute("aria-current",o===Vi)),vu()}function g0(s){let e=ei[s];ge={...m0,design:ge.design,labels:!1,iso:s,view:"studio"},e.userData.only&&(ge.design=e.userData.only),fs();let t=new ue.Box3;e.updateWorldMatrix(!0,!0),e.traverse(c=>{c.isMesh&&!c.userData.cap&&t.expandByObject(c)});let n=t.getBoundingSphere(new ue.Sphere),i=n.radius>60,r=i?n.radius*.62:n.radius,o=i?U(-.12,.62,.78):ni(-.62,.55,1).sub(ni(0,0,0)),a=n.center.clone().addScaledVector(o.normalize(),r*2.75),l=sT[s];l?Ya(U(...l[0]),U(...l[1])):Ya(Su(a,n.center),n.center),yy(s),tt("#cap h2").textContent=e.userData.name,tt("#cap p").textContent="Putar, geser, dan perbesar untuk melihat detail. Tekan Berikutnya untuk melanjutkan presentasi."}var sT={salTol:[[-3,9.5,7],[20,.2,-4.6]],salUnderpass:[[-10,5.2,1.5],[-1,-.4,-14]],salLama:[[-6,11,16],[24,-2,2]],pipa2022:[[-10,10,12],[14,-.5,-8]],tol:[[-38,34,62],[24,0,-24]],kcic:[[-60,34,0],[40,7,-66]],underpass:[[-20,10,22],[-2,1,-16]],cangkuang:[[430,26,34],[397,-2,-30]],drainUtara:[[12,24,-18],[27,-1,-66]],gorong:[[10,8,14],[30,-1,-20]]};function yy(s){let e=ei[s]?.userData;!e?.name||!e.desc||(tt("#info").hidden=!1,tt("#info h3").textContent=e.name,tt("#info p").textContent=e.desc,tt("#info dl").innerHTML=(e.dims||[]).map(([t,n])=>`<div><dt>${t}</dt><dd>${n}</dd></div>`).join(""),tt("#info small").textContent=e.only==="terbuka"?e.sheet==="usulan"?"Usulan, tidak ada pada gambar 2022":"Usulan. Alurnya merujuk gambar 2022, lembar 01\u201303":e.sheet?"Gambar 2022, lembar "+e.sheet:"",tt("#info").dataset.id=s,tt("#iso").textContent=ge.iso?"Kembali ke adegan":"Lihat model ini saja")}function vu(){tt("#info").hidden=!0}{let s=null,e=new ue.Raycaster;jt.domElement.addEventListener("pointerdown",t=>{s=[t.clientX,t.clientY],ii=null,Fs()}),jt.domElement.addEventListener("wheel",()=>{ii=null},{passive:!0}),jt.domElement.addEventListener("pointerup",t=>{if(!s||Math.hypot(t.clientX-s[0],t.clientY-s[1])>5)return;let n=jt.domElement.getBoundingClientRect();e.setFromCamera(new ue.Vector2((t.clientX-n.left)/n.width*2-1,-(t.clientY-n.top)/n.height*2+1),gn);let i=[],r=c=>c.visible&&c.children.forEach(h=>h.visible&&h.traverse(u=>{u.isMesh&&!u.isInstancedMesh&&!u.userData.cap&&u.visible&&i.push(u)}));r(Lt),r(Un);let o=ge.cut&&ge.view==="studio",a=e.intersectObjects(i,!1).find(c=>!o||Mf.distanceToPoint(c.point)>=-.001);if(!a)return vu();let l=a.object;for(;l&&!l.userData.id;)l=l.parent;l&&ei[l.name]?.userData.desc?yy(l.name):vu()})}tt("#scn").innerHTML=pr.map(s=>`<li><button>${s.t}</button></li>`).join("");document.querySelectorAll("#scn button").forEach((s,e)=>s.onclick=()=>{Fs(),ds(e),vy()});tt("#lay").innerHTML=uy.map(([s,e])=>`<label><input type="checkbox" data-l="${s}"><span>${e}</span></label>`).join("");tt("#cat").innerHTML=a0.map(([s,e])=>`<h3>${s}</h3><ul>${e.map(t=>`<li><button data-c="${t}">${ei[t].userData.name}</button></li>`).join("")}</ul>`).join("");tt("#cuts").innerHTML=xf.map(([s])=>`<button data-k="${s}">${s}-${s}</button>`).join("")+'<button data-k="">Utuh</button>';document.querySelectorAll("[data-l]").forEach(s=>s.onchange=()=>{let e=s.dataset.l;ge.off=s.checked?ge.off.filter(t=>t!==e&&(e!=="kendaraan"||t!=="jalanTraffic")):[...ge.off,e],fs()});document.querySelectorAll("[data-c]").forEach(s=>s.onclick=()=>{Fs(),g0(s.dataset.c),vy()});document.querySelectorAll("[data-t]").forEach(s=>s.onchange=()=>{let e=s.dataset.t;ge[e]=s.checked,fs()});document.querySelectorAll("[name=ds]").forEach(s=>s.onchange=()=>{ge.design=s.value,ge.iso=null,fs()});var rT=s=>{let e=n=>ni(...n),t=e([1.8,-.75,1.4]);Ya(Su(e(s==="z"?[2.4,.2,20]:[-17.5,.2,1.4]),t),t)};function x0(s){Fs();let e=xf.find(t=>t[0]===s);if(ge={...ge,view:"studio",iso:null,existing:!1,explode:0,rebar:!1,rain:!1,flood:0,off:["pagar"],dims:s==="B",cut:e?[e[1],e[2]]:null},fs(),vu(),tt("#cap h2").textContent=s?`Potongan ${s}-${s}`:"Bangunan utuh",tt("#cap p").textContent=s?"Bidang potong mengikuti garis potong pada denah gambar 2022. Geser bidangnya lewat tab Atur.":"Putar, geser, dan perbesar untuk memeriksa tiap sisi.",e)rT(e[1]);else{let t=ni(2.2,.8,1.6);Ya(Su(ni(-8,5,12),t),t)}}document.querySelectorAll("[data-k]").forEach(s=>s.onclick=()=>x0(s.dataset.k));tt("#cp").oninput=s=>{ge.cut||x0("B"),ge.cut=[ge.cut[0],+s.target.value],ge.dims=!1,fs()};tt("#ex").oninput=s=>{ge={...ge,view:"studio",iso:null,cut:null,existing:!1,rain:!1,flood:0,dims:!1,explode:+s.target.value,off:[...new Set([...ge.off,"airLokal","airBak"])]},fs()};tt("#fl").oninput=s=>{let e=ge.view;if(ge={...ge,view:"site",iso:null,cut:null,explode:0,flood:+s.target.value},fs(),e!=="site"){let t=U(-3.5,1.2,-12);Ya(Su(U(-16,5.2,15),t),t)}};function oT(){document.querySelectorAll("[data-l]").forEach(t=>t.checked=!ge.off.includes(t.dataset.l)),document.querySelectorAll("[data-t]").forEach(t=>t.checked=!!ge[t.dataset.t]),document.querySelectorAll("[name=ds]").forEach(t=>t.checked=t.value===ge.design);let s=ge.cut;document.querySelectorAll("[data-k]").forEach(t=>{let n=xf.find(i=>i[0]===t.dataset.k);t.setAttribute("aria-pressed",n?!!s&&s[0]===n[1]&&Math.abs(s[1]-n[2])<.01:!s&&ge.view==="studio"&&!ge.iso)});let e=tt("#cp");s&&(e.min=s[0]==="z"?-1:-2.9,e.max=s[0]==="z"?5.6:8.6,e.value=s[1]),tt("#ex").value=ge.explode,tt("#fl").value=ge.flood,tt("#flv").textContent=(+ge.flood).toFixed(2).replace(".",",")+" m",document.querySelectorAll("[data-c]").forEach(t=>t.setAttribute("aria-current",t.dataset.c===ge.iso))}var xu=[...document.querySelectorAll("[role=tab]")],py=s=>{xu.forEach(e=>{let t=e===s;e.setAttribute("aria-selected",t),e.tabIndex=t?0:-1,tt("#"+e.getAttribute("aria-controls")).hidden=!t})};xu.forEach((s,e)=>{s.onclick=()=>py(s),s.onkeydown=t=>{let n={ArrowRight:1,ArrowLeft:-1}[t.key];if(n){t.stopPropagation();let i=xu[(e+n+xu.length)%xu.length];py(i),i.focus()}}});var vy=()=>{innerWidth<900&&_0(!1)};function _0(s){document.body.classList.toggle("open",s),tt("#menu").setAttribute("aria-expanded",s),tt("#menu").textContent=s?"Tutup panel":"Buka panel",Mu()}tt("#menu").onclick=()=>_0(!document.body.classList.contains("open"));tt("#prev").onclick=()=>{Fs(),ds(Vi-1)};tt("#next").onclick=()=>{Fs(),ds(Vi+1)};var _u=0;function Fs(){_u&&(clearInterval(_u),_u=0,tt("#play").textContent="Putar otomatis")}tt("#play").onclick=()=>{if(_u)return Fs();ds(Vi+1),_u=setInterval(()=>ds(Vi+1),9e3),tt("#play").textContent="Hentikan"};tt("#full").onclick=()=>{let s=document;s.fullscreenElement?s.exitFullscreen():s.documentElement.requestFullscreen?.()};tt("#iso").onclick=()=>{ge.iso?ds(Vi):g0(tt("#info").dataset.id)};tt("#x").onclick=vu;var y0=(s,e)=>{let t=document.createElement("a");t.href=URL.createObjectURL(s),t.download=e,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),9e3)};tt("#shot").onclick=()=>{jt.render(hn,gn),jt.domElement.toBlob(s=>y0(s,"rumah-pompa-cibaduyut.png"))};async function v0(s){let e=new ue.Group;for(let t of s){let n=new ue.Group;n.name=t.userData.name||t.name,t.updateWorldMatrix(!0,!0),t.traverse(i=>{if(i.isMesh&&!i.isInstancedMesh&&!i.userData.cap&&!i.userData.text){let r=new ue.Mesh(i.geometry,i.userData.mat||i.material);r.applyMatrix4(i.matrixWorld),n.add(r)}}),e.add(n)}return new dr().parseAsync(e,{binary:!0,maxTextureSize:512})}tt("#glb").onclick=async()=>{let s=tt("#info").dataset.id,e=tt("#glb");e.disabled=!0,e.textContent="Menyiapkan\u2026";try{y0(new Blob([await v0([ei[s]])]),s+".glb")}finally{e.disabled=!1,e.textContent="Unduh GLB"}};tt("#glball").onclick=async()=>{let s=tt("#glball");s.disabled=!0;let e=ge;try{y0(new Blob([await v0(Lt.children.filter(t=>t.userData.id&&!["tanah","tulangan","tutupStub","airLokal","airBak"].includes(t.name)))]),"rumah-pompa-lengkap.glb")}finally{s.disabled=!1}};addEventListener("keydown",s=>{/INPUT|SELECT|TEXTAREA/.test(s.target.tagName)&&s.target.type!=="checkbox"||(["ArrowRight","PageDown"].includes(s.key)?(Fs(),ds(Vi+1)):["ArrowLeft","PageUp"].includes(s.key)?(Fs(),ds(Vi-1)):s.key.toLowerCase()==="h"?document.body.classList.toggle("bare"):s.key.toLowerCase()==="f"&&tt("#full").click())});function Mu(){let s=innerWidth,e=innerHeight,t=document.body.classList.contains("open")&&s>=900&&!document.body.classList.contains("bare");jt.setSize(s,e),wf.setSize(s,e),gn.aspect=s/e;let n=document.body.classList.contains("bare"),i=t?340:0,r=n?0:s<900?e*.2:e*.13;gn.setViewOffset(s+i,e+r,i,r,s,e),gn.aspect=(s+i)/(e+r),gn.updateProjectionMatrix(),p0.forEach(([o])=>o.material.resolution.set(s,e))}addEventListener("resize",Mu);new MutationObserver(Mu).observe(document.body,{attributes:!0,attributeFilter:["class"]});var yf={t:0,l:performance.now()},my=0;function bi(s,e){let t=e??Math.min(.05,(s-yf.l)/1e3);yf.l=s,yf.t+=t;let n=yf.t;if(my++,ii){let l=po((s-ii.s)/ii.ms,0,1),c=l<.5?4*l*l*l:1-Math.pow(-2*l+2,3)/2;gn.position.lerpVectors(ii.p0,ii.p1,c);let h=Math.sin(c*Math.PI)*ii.p0.distanceTo(ii.p1)*.12;gn.position.y+=h,Hn.target.lerpVectors(ii.t0,ii.t1,c),l>=1&&(ii=null)}Hn.update();let i=gn.position.distanceTo(Hn.target),r=ge.view==="site"&&!ge.iso;if(r)for(let l of mu)l(n);vt.water.normalMap.offset.set(n*.03,-n*.32),h0.material.normalMap.offset.set(n*.015,n*.02);let o=gr||d0?1:1-Math.exp(-t*1.6);_f+=(ge.flood-_f)*o,h0.position.y=_f-.02,h0.visible=r&&_f>.012,Mo+=((ge.view==="studio"&&!ge.iso?ge.explode:0)-Mo)*(gr||d0?1:1-Math.exp(-t*4));for(let l of Lt.children){let c=l.userData.ex;c&&l.position.set(c[0]*Mo,c[1]*Mo,c[2]*Mo)}ei.airBak.position.y=1.5+Math.sin(n*.5)*.12,f0.visible&&f0.position.set(gn.position.x,gn.position.y-12-n*17%26+13,gn.position.z),tT(n,i);for(let l of nT){let c=ge.view==="studio"?"studio":i>75?"site":"near";l.o.visible=ge.labels&&!ge.iso&&l.g===c&&!(l.only&&l.only!==ge.design)&&!ge.existing&&!ge.rebar&&Mo<.05&&!(l.g==="studio"&&l.t==="Panel listrik"&&ge.cut)&&!(ge.off.includes("dindingMiring")&&/Inlet|Pompa|Portal/.test(l.t))&&!(ge.dims&&innerWidth<900)&&(!ge.lb||l.g!=="near"||ge.lb.includes(l.t))}let a=po(i*.95,14,240);if(yu>0||r&&my%2===0&&!ge.off.includes("kendaraan")||Mo>.01||ii){let l=Hn.target,c=a/60;Gi.target.position.set(Math.round(l.x/c)*c,0,Math.round(l.z/c)*c),Gi.position.copy(Gi.target.position).add(U(-.52,.86,.62).multiplyScalar(260));let h=Gi.shadow.camera;h.right!==a&&(h.left=h.bottom=-a,h.right=h.top=a,h.near=40,h.far=560,h.updateProjectionMatrix()),jt.shadowMap.needsUpdate=!0,yu--}jt.render(hn,gn),wf.render(hn,gn)}_0(innerWidth>=900);Mu();ds(Math.max(0,pr.findIndex(s=>s.id===(gy.get("adegan")||location.hash.slice(1)))),0);document.body.classList.add("ready");gr?(window.__app={go:s=>{ds(s,0),bi(0,.6),bi(0,.02)},iso:s=>{g0(s),bi(0,.6),bi(0,.02)},cut:s=>{x0(s),bi(0,.6),bi(0,.02)},set:s=>{Object.assign(ge,s),fs(),bi(0,.6),bi(0,.02)},cam:(s,e)=>{gn.position.set(...s),Hn.target.set(...e),Hn.update(),yu=2,bi(0,.02)},frame:bi,SCENES:pr,CATALOG:a0,COMPS:ei,glb:v0,B:Lt,S:Un,THREE:ue,resize:Mu,toWorld:ni},bi(0,3)):jt.setAnimationLoop(bi);
/*! Bundled license information:

polygon-clipping/dist/polygon-clipping.umd.js:
  (**
   * splaytree v3.1.2
   * Fast Splay tree for Node and browser
   *
   * @author Alexander Milevski <info@w8r.name>
   * @license MIT
   * @preserve
   *)
  (*! *****************************************************************************
      Copyright (c) Microsoft Corporation. All rights reserved.
      Licensed under the Apache License, Version 2.0 (the "License"); you may not use
      this file except in compliance with the License. You may obtain a copy of the
      License at http://www.apache.org/licenses/LICENSE-2.0
  
      THIS CODE IS PROVIDED ON AN *AS IS* BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
      KIND, EITHER EXPRESS OR IMPLIED, INCLUDING WITHOUT LIMITATION ANY IMPLIED
      WARRANTIES OR CONDITIONS OF TITLE, FITNESS FOR A PARTICULAR PURPOSE,
      MERCHANTABLITY OR NON-INFRINGEMENT.
  
      See the Apache Version 2.0 License for specific language governing permissions
      and limitations under the License.
      ***************************************************************************** *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
