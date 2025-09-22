import "./TaskManager.css";

export default function TaskManager() {
  return (
    <div className="task-manager">
      <h6>Task Manager</h6>
      <form>
        <div className="form-group">
          <label>Sales Person</label>
          <input className="form-control" value="INT Vedant Sales" readOnly />
        </div>
        <div className="form-group">
          <label>Order Value</label>
          <input className="form-control" />
        </div>
        <div className="form-group">
          <label>Buying Plan</label>
          <input type="date" className="form-control" />
        </div>
        <div className="form-group">
          <label>Name</label>
          <input className="form-control" />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input className="form-control" />
        </div>
        <div className="form-group">
          <label>Mobile</label>
          <input className="form-control" />
        </div>
      </form>
    </div>
  );
}
