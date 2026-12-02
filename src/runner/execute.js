export async function executeScript(python, code) {
  python.FS.writeFile('example.py', code)
  const output = await python.runPythonAsync(`
from contextlib import redirect_stderr, redirect_stdout
from io import StringIO
from runpy import run_path
from traceback import print_exception

output = StringIO()
succeeded = True
with redirect_stdout(output), redirect_stderr(output):
    try:
        run_path("example.py", run_name="__main__")
    except Exception as error:
        succeeded = False
        trace = error.__traceback__
        while trace.tb_next and trace.tb_frame.f_code.co_filename != "example.py":
            trace = trace.tb_next
        print_exception(type(error), error, trace)
output.getvalue()
`)
  return { status: python.globals.get('succeeded') ? 'success' : 'error', output }
}
