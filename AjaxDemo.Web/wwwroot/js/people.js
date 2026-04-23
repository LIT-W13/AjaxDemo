$(() => {
    const modal = new bootstrap.Modal($("#modal")[0]);
    refreshPeople();


    $("#add").on('click', function () {
        $("#firstName").val('');
        $("#lastName").val('');
        $("#age").val('');
        modal.show();
    })

    $("#save").on('click', function () {
        const firstName = $("#firstName").val();
        const lastName = $("#lastName").val();
        const age = $("#age").val();

        $.post('/home/addperson', {
            firstName: firstName,
            lastName: lastName,
            age: age
        }, function () {
            refreshPeople();
            modal.hide();

        })
    })

    function refreshPeople(cb) {
        $("tbody tr:gt(0)").remove();
        $("#spinner-row").show();

        $.get('/home/getpeople', function (people) {
            people.forEach(person => {
                $("tbody").append(`<tr>
                <td>${person.firstName}</td>
                <td>${person.lastName}</td>
                <td>${person.age}</td>
                </tr>`)
            })

            if (cb) {
                cb();
            }

            $("#spinner-row").hide();
        })
    }
})