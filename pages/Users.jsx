import {useParams} from "react-route-dom";
function Users() {
    const[username]=useParams;
    return (
<div>username</div>
    );
}
export default Users;