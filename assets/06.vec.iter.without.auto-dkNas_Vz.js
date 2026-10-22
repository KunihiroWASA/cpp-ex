var e=`#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> p = {3, 1, 4, 1, 5};
    for (vector<int>::iterator itr = p.begin(); itr != p.end(); ++itr) {
        cout << *itr << " ";
    }

    return 0;
}
`;export{e as default};