var e=`#include <iostream>
using namespace std;
class Athlete {
  public:
    double world_record;
    double record;

    Athlete(double i) {
        world_record = 9.69;
        record = i;
    }
    double get_diff() {
        return record - world_record;
    }
};


int main() {
    Athlete A(10.1), B(11), C(9.74);
    cout << "A: " << A.get_diff() << endl;
    cout << "B: " << B.get_diff() << endl;
    cout << "C: " << C.get_diff() << endl;

    cout << "世界記録が 9.58 に更新！" << endl;
    A.world_record = 9.58;
    B.world_record = 9.58;
    C.world_record = 9.58;

    cout << "A: " << A.get_diff() << endl;
    cout << "B: " << B.get_diff() << endl;
    cout << "C: " << C.get_diff() << endl;
    return 0;
}
`;export{e as default};