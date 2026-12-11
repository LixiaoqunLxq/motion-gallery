const key=new URLSearchParams(location.search).get('id');
const root=createRoot(document.querySelector('#root'));
function failure(error){document.body.dataset.error=String(error);root.render(<button onClick={()=>location.reload()}>重新加载此组件</button>)}
class Boundary extends React.Component{
 state={failed:false};
 static getDerivedStateFromError(){return {failed:true}}
 componentDidCatch(error){document.body.dataset.error=String(error)}
 render(){return this.state.failed?<button onClick={()=>location.reload()}>重新加载此组件</button>:this.props.children}
}
components[key]().then(({default:Demo})=>root.render(<Boundary><ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} storageKey="motion-gallery-preview-theme"><Demo/></ThemeProvider></Boundary>)).catch(failure);
