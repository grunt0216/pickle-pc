# Pickle Inbox

[한국어](README.md) · **English**

A personal web app for handing tasks to Pickle (an AI assistant app) from a PC browser through a Google Sheet. No server.

> Unofficial personal tool, not affiliated with the makers of Pickle. Modified from an MIT-licensed open-source project (see LICENSE).

The message copied for Pickle looks like this (default 30-minute schedule):

```text
This Google Sheet is my task inbox: <sheet link>
Check the Tasks tab every 30 minutes and handle it automatically.
1. Look at rows whose Status is pending, starting from the top.
2. When you start a task, change its Status to running.
3. When you finish, write a one- or two-sentence answer in Reply and the full result in Result, then change Status to done.
4. If you can't do it, write why in Reply and change Status to failed.
5. If you have an alert or suggestion for me, add a new row with a title in Task and the details in Reply, and set Status to done.
6. Don't edit the Id, Task, Category or CreatedAt cells. Leave Id empty on new rows.
7. If Task includes a Google Drive image link, open the image and use it for the task.
```

Optional one-time history line (7 days):

```text
8. Only once, at the start: add new rows for the tasks I gave you in the last 7 days and their results, as far as you remember. Put the task in Task, a one- or two-sentence result in Reply and the full result in Result, set Status to done (failed if it wasn't finished) and Category to task, and write the date and time I asked in CreatedAt as YYYY-MM-DD HH:mm:ss. Add them oldest first and leave Id empty.
```

## License

[MIT](LICENSE)
