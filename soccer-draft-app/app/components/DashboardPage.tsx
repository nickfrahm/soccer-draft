import PageHeader from "./PageHeader";

export default function DashboardPage() {
  return (
    <main>
      <div>
        <PageHeader />

        <section aria-labelledby="dashboard-title">
          <p>The table</p>
          <h1 id="dashboard-title">
            Draft standings
          </h1>
          <p>
            A quick look at how our clubs are performing and where each manager
            stands.
          </p>
          <p>
            Data current through latest available results
          </p>
        </section>

        <section aria-labelledby="standings-title">
          <div>
            <h2 id="standings-title">
              Manager rankings
            </h2>
            <p>Combined club points</p>
          </div>

          <p>
            The four manager score cards will go here. Next, you can build one
            reusable score card and fill it with sample data.
          </p>
        </section>

        <section aria-labelledby="clubs-title">
          <div>
            <h2 id="clubs-title">
              Points by club
            </h2>
            <p>
              League points + Champions League points
            </p>
          </div>

          <div>
            <table>
              <thead>
                <tr>
                  <th scope="col">
                    Manager / club
                  </th>
                  <th scope="col">
                    Domestic league
                  </th>
                  <th scope="col">
                    Champions League
                  </th>
                  <th scope="col">
                    Club total
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan={4}>
                    Club rows will go here once you add sample team data.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
