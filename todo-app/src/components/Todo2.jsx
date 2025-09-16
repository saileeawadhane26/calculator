function Todo2() {
  let todoName = "Go to college";
  let todoDate = "18 / 4 / 2025";
  return (
    <div class="container text-center">
      <div class="row ss-row">
        <div class="col-6">{todoName}</div>
        <div class="col-4">{todoDate}</div>
        <div class="col-2">
          <button type="button" class="btn btn-danger ss-btn">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default Todo2;
