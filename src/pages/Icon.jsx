import "./Blog.css"
function Icon({data}) {
    return (
<div className="container">
<a href={data.url}><img src={data.imagelink}/></a>
<div className="title">{data.title}</div>
</div>
    );
}
export default Icon