import { showClosureNotice } from 'public/siteClosure';

$w.onReady(async function () {
    await showClosureNotice($w('Text'), $w('Button'), /not in use/i, true);
    await Promise.all([
        ...$w('Table').map((table) => table.delete()),
        ...$w('DatePicker').map((datePicker) => datePicker.delete())
    ]);
});
