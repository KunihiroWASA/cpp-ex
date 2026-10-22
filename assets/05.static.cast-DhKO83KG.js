var e=`#include <iostream>
using namespace std;

int main() {
    int i;
    double p = 3.1415;
    i = static_cast<int>(p);
    // この例では i = (int)p; と同じ結果になる．

    cout << i << endl;
    return 0;
}
`;export{e as default};